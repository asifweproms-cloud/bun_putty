import { getCloudflareContext } from "@opennextjs/cloudflare";
import { emailPattern, sendContactEmail } from "./smtp";

interface ContactEnv {
  ZOHO_EMAIL?: string;
  ZOHO_APP_PASSWORD?: string;
  CONTACT_TO?: string;
  CONTACT_RATE_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const failure = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return failure("Invalid submission origin.", 403);
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json" || !request.body) {
    return failure("Invalid submission format.", 415);
  }

  let data: unknown;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24_000) {
        await reader.cancel();
        return failure("Message is too large.", 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    data = JSON.parse(body + decoder.decode());
  } catch {
    return failure("Invalid submission format.", 400);
  } finally {
    reader.releaseLock();
  }

  if (!data || typeof data !== "object") return failure("Invalid submission.", 400);
  const fields = data as Record<string, unknown>;
  const field = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const name = field("name");
  const email = field("email");
  const message = field("message");
  if (!name || name.length > 100 || email.length > 254 || !emailPattern.test(email) ||
      !message || message.length > 3000) {
    return failure("Enter your name, a valid email, and a message up to 3,000 characters.", 400);
  }

  const { env } = await getCloudflareContext({ async: true }).catch(() => ({ env: {} }));
  const { ZOHO_EMAIL: from, ZOHO_APP_PASSWORD: password, CONTACT_TO: to, CONTACT_RATE_LIMIT: limiter } = env as ContactEnv;
  if (!from || !to || !password || !limiter || !emailPattern.test(from) || !emailPattern.test(to)) {
    return failure("The contact form is temporarily unavailable.", 503);
  }

  try {
    const { success } = await limiter.limit({ key: request.headers.get("CF-Connecting-IP") || "unknown" });
    if (!success) return failure("Too many messages. Please try again in a minute.", 429);

    await sendContactEmail({ from, to, password, name, email, message });
    return Response.json({ sent: true });
  } catch (error) {
    console.error("Contact delivery failed", error instanceof Error ? error.message : "Unknown error");
    return failure("Your message could not be sent. Please try again later.", 502);
  }
}
