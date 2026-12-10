import { randomUUID } from "node:crypto";

// D1 is optional. Credentials and transcript contents stay server-side.
export function chatLoggingConfigured() {
  return Boolean(
    process.env.CHAT_LOGGING_ENABLED === "true" &&
    process.env.CLOUDFLARE_ACCOUNT_ID &&
    process.env.CLOUDFLARE_D1_DATABASE_ID &&
    process.env.CLOUDFLARE_D1_API_TOKEN,
  );
}

export async function saveChatTurn(turn: {
  conversationId: string;
  question: string;
  answer: string;
}) {
  if (!chatLoggingConfigured()) return;

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(process.env.CLOUDFLARE_ACCOUNT_ID!)}/d1/database/${encodeURIComponent(process.env.CLOUDFLARE_D1_DATABASE_ID!)}/query`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.CLOUDFLARE_D1_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sql: "INSERT INTO chat_turns (id, conversation_id, created_at, question, answer) VALUES (?, ?, ?, ?, ?)",
          params: [randomUUID(), turn.conversationId, new Date().toISOString(), turn.question, turn.answer],
        }),
        signal: AbortSignal.timeout(3000),
      },
    );
    const data = await response.json() as { success?: boolean; result?: Array<{ success?: boolean }> };
    if (!response.ok || data.success !== true || data.result?.some((item) => item.success === false)) throw new Error("D1 write failed");
  } catch {
    // Logging is best-effort and must not interrupt a visitor's chat.
    console.error("Portfolio chat logging failed.");
  }
}
