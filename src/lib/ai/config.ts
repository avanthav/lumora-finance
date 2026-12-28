const DEFAULT_MODEL = "gemini-3.1-flash-lite";

export const aiConfig = {
  model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
  temperature: 0.3,
  maxOutputTokens: 2048,
  requestTimeoutMs: 20_000,
} as const;

export const chatLimits = {
  maxMessageLength: 1000,
  maxReplyLength: 2000,
  /** Three turns: a turn is one customer message and one reply. */
  maxHistoryMessages: 6,
} as const;

export const chatRateLimit = {
  maxRequests: 5,
  windowMs: 60_000,
} as const;
