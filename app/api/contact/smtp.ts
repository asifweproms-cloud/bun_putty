import { Buffer } from "node:buffer";
import { connect } from "node:tls";
import { randomUUID } from "node:crypto";
import { formatContactEmail } from "./email";

export const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export async function sendContactEmail({
  from, to, password, email, title, details,
}: Record<"from" | "to" | "password" | "email" | "title", string> & { details: [string, string][] }) {
  const host = "smtp.zoho.com";
  const socket = connect({ host, port: 465, servername: host });
  const timeout = setTimeout(() => socket.destroy(new Error("SMTP timed out")), 12_000);
  socket.setEncoding("utf8");
  const replies = socket[Symbol.asyncIterator]();
  let buffer = "";

  async function expect(code: number) {
    for (;;) {
      const end = buffer.indexOf("\r\n");
      if (end < 0) {
        const next = await replies.next();
        if (next.done) throw new Error("SMTP closed the connection");
        buffer += next.value;
        if (buffer.length > 16_384) throw new Error("SMTP reply too large");
        continue;
      }

      const line = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      if (!line.startsWith(String(code))) throw new Error(`SMTP rejected step expecting ${code}`);
      if (line[3] === " ") return;
      if (line[3] !== "-") throw new Error("Invalid SMTP response");
    }
  }

  async function command(value: string, code: number) {
    socket.write(value + "\r\n");
    await expect(code);
  }

  try {
    await expect(220);
    await command("EHLO bun-patty", 250);
    const credentials = Buffer.from(`\0${from}\0${password}`).toString("base64");
    await command(`AUTH PLAIN ${credentials}`, 235);
    await command(`MAIL FROM:<${from}>`, 250);
    await command(`RCPT TO:<${to}>`, 250);
    await command("DATA", 354);
    const { text, html } = formatContactEmail(title, details);
    const boundary = `bun-patty-${randomUUID()}`;
    const part = (type: string, content: string) => [
      `--${boundary}`,
      `Content-Type: text/${type}; charset=UTF-8`,
      "Content-Transfer-Encoding: base64",
      "",
      ...(Buffer.from(content).toString("base64").match(/.{1,76}/g) ?? []),
    ];
    await command([
      `From: Bun & Patty Website <${from}>`,
      `To: <${to}>`,
      `Reply-To: <${email}>`,
      `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
      `Subject: Bun & Patty | ${title}`,
      "MIME-Version: 1.0",
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      "",
      ...part("plain", text),
      ...part("html", html),
      `--${boundary}--`,
      ".",
    ].join("\r\n"), 250);
  } finally {
    clearTimeout(timeout);
    socket.destroy();
  }
}
