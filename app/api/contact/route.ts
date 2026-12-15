import { getCloudflareContext } from "@opennextjs/cloudflare";
import { careNeeds, consultationOptions, dialCodes, locations, referralSources, services } from "@/data/contact";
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
  const kind = field("kind");
  if (kind !== "guide" && kind !== "message") return failure("Invalid form type.", 400);
  const names = kind === "guide" ? [field("name")] : [field("firstName"), field("lastName")];
  const phone = field("phone");
  const email = field("email");
  if (names.some((name) => !name || name.length > 100) || !phone || phone.length > 40 ||
      !/[0-9]/.test(phone) || !/^[0-9+(). xX#-]+$/.test(phone) ||
      email.length > 254 || !emailPattern.test(email)) {
    return failure("Enter your name, a valid phone number, and a valid email address.", 400);
  }
  const details: [string, string][] = [
    ["Name", names.join(" ")],
    ["Email Address", email],
  ];
  const title = kind === "guide" ? "Care Planning Guide Request" : "New Contact Message";

  if (kind === "guide") {
    const careNeed = field("careNeed");
    const timeline = field("timeline");
    const consultation = field("consultation");
    if ((careNeed && !careNeeds.includes(careNeed)) || timeline.length > 150 ||
        (consultation && !consultationOptions.includes(consultation))) {
      return failure("Check your care preferences and try again.", 400);
    }
    details.push(["Phone Number", phone], ["Care Need", careNeed],
      ["Preferred Start Timeline", timeline], ["Preferred Consultation", consultation]);
  } else {
    const dialCode = field("dialCode");
    const referral = field("referral");
    const location = field("location");
    const message = field("message");
    const selected = fields.services;
    if (!dialCodes.includes(dialCode) || (referral && !referralSources.includes(referral)) ||
        (location && !locations.includes(location)) || !Array.isArray(selected) ||
        selected.length > services.length || selected.some((item) => !services.includes(item)) ||
        !message || message.length > 3000) {
      return failure("Check the selected options and enter a message up to 3,000 characters.", 400);
    }
    details.push(["Phone Number", phone.startsWith("+") ? phone : `${dialCode} ${phone}`],
      ["How They Heard About Us", referral], ["Location", location],
      ["Selected Services", [...new Set(selected)].join(", ")], ["Message", message]);
  }

  const { env } = await getCloudflareContext({ async: true }).catch(() => ({ env: {} }));
  const { ZOHO_EMAIL: from, ZOHO_APP_PASSWORD: password, CONTACT_TO: to, CONTACT_RATE_LIMIT: limiter } = env as ContactEnv;
  if (!from || !to || !password || !limiter || !emailPattern.test(from) || !emailPattern.test(to)) {
    return failure("The contact form is temporarily unavailable.", 503);
  }

  try {
    const { success } = await limiter.limit({ key: request.headers.get("CF-Connecting-IP") || "unknown" });
    if (!success) return failure("Too many messages. Please try again in a minute.", 429);

    await sendContactEmail({ from, to, password, email, title, details });
    return Response.json({ sent: true });
  } catch (error) {
    console.error("Contact delivery failed", error instanceof Error ? error.message : "Unknown error");
    return failure("Your message could not be sent. Please try again later.", 502);
  }
}
