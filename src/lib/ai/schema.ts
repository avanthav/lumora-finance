import { chatLimits } from "@/lib/ai/config";
import { isRecord } from "@/lib/is-record";

/** Each category with the description the model uses to choose it. */
export const chatCategories = {
  loan_enquiry:
    "questions about loans, leasing or gold loans, including eligibility and terms",
  payment_issue: "failed, missing, late or incorrect payments",
  complaint: "dissatisfaction with a service, a branch or a member of staff",
  account_request:
    "opening, changing or closing an account or deposit, statements, lost cards",
  general: "anything else, including greetings, branches and opening hours",
} as const;

/** Each urgency level with the description the model uses to choose it. */
export const chatUrgencies = {
  low: "general information, no time pressure",
  medium: "needs follow-up soon, but no money or security is at immediate risk",
  high: "lost card, suspected fraud, failed payment or anything else that needs action now",
} as const;

export type ChatCategory = keyof typeof chatCategories;
export type ChatUrgency = keyof typeof chatUrgencies;

export interface ChatReply {
  category: ChatCategory;
  urgency: ChatUrgency;
  reply: string;
}

export const chatReplyJsonSchema = {
  type: "object",
  properties: {
    category: { type: "string", enum: Object.keys(chatCategories) },
    urgency: { type: "string", enum: Object.keys(chatUrgencies) },
    reply: {
      type: "string",
      description:
        "Short, polite reply in the same language as the customer's latest message",
    },
  },
  required: ["category", "urgency", "reply"],
  additionalProperties: false,
} as const;

function isKeyOf<T extends object>(
  options: T,
  value: unknown,
): value is keyof T {
  return typeof value === "string" && Object.hasOwn(options, value);
}

/** Returns a checked reply, or null if the model's output is not valid. */
export function parseChatReply(json: string | undefined): ChatReply | null {
  if (!json) return null;

  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return null;
  }

  if (!isRecord(value) || typeof value.reply !== "string") return null;

  const { category, urgency } = value;
  const reply = value.reply.trim();

  if (
    !isKeyOf(chatCategories, category) ||
    !isKeyOf(chatUrgencies, urgency) ||
    reply.length === 0 ||
    reply.length > chatLimits.maxReplyLength
  ) {
    return null;
  }

  return { category, urgency, reply };
}
