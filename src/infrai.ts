type Reply<T> = { ok: boolean; data: T; error?: { code?: string; hint?: string }; metadata?: Record<string, unknown> };
const BASE = "https://api.infrai.cc";
const KEY = process.env.INFRAI_API_KEY;
async function sendRequest<T>(payload: Record<string, unknown>, requestKey: string): Promise<T> {
  if (!KEY) throw new Error("INFRAI_API_KEY is required");
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(`${BASE}/v1/email/send`, { method: "POST", headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "Idempotency-Key": requestKey }, body: JSON.stringify(payload) });
    if (response.status === 429 && attempt < 2) { const retryAfter = Number(response.headers.get("Retry-After")) || 0; await new Promise((resolve) => setTimeout(resolve, Math.max(retryAfter * 1000, 2 ** attempt * 250))); continue; }
    const reply = (await response.json()) as Reply<T>;
    if (!reply.ok) throw new Error(reply.error?.hint ?? reply.error?.code ?? "email send failed");
    return reply.data;
  }
  throw new Error("email send retry limit reached");
}
export const infrai = { email: { send: (payload: Record<string, unknown>, requestKey: string) => sendRequest(payload, requestKey) } };
