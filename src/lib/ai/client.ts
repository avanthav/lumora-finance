import "server-only";
import { GoogleGenAI } from "@google/genai";
import { aiConfig } from "@/lib/ai/config";
import { buildSystemPrompt } from "@/lib/ai/prompt";
import {
  chatReplyJsonSchema,
  parseChatReply,
  type ChatReply,
} from "@/lib/ai/schema";
import type { ChatRequest } from "@/types/chat";

let client: GoogleGenAI | undefined;

/** Created on first use, so a build does not need the API key. */
function getClient(): GoogleGenAI {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set.");
    }
    client = new GoogleGenAI({
      apiKey,
      httpOptions: { timeout: aiConfig.requestTimeoutMs },
    });
  }
  return client;
}

/** Sends the conversation to Gemini. Throws if the call or its output fails. */
export async function generateChatReply({
  message,
  history,
}: Required<ChatRequest>): Promise<ChatReply> {
  const response = await getClient().models.generateContent({
    model: aiConfig.model,
    contents: [...history, { role: "user" as const, text: message }].map(
      ({ role, text }) => ({
        role: role === "assistant" ? "model" : "user",
        parts: [{ text }],
      }),
    ),
    config: {
      systemInstruction: buildSystemPrompt(),
      temperature: aiConfig.temperature,
      maxOutputTokens: aiConfig.maxOutputTokens,
      responseMimeType: "application/json",
      responseJsonSchema: chatReplyJsonSchema,
    },
  });

  const reply = parseChatReply(response.text);
  if (!reply) {
    throw new Error("The model returned an invalid reply.");
  }
  return reply;
}
