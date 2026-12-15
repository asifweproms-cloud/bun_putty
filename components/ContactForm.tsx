"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await result.json();
      if (result.ok && data.sent) {
        form.reset();
        setStatus("Thanks! Your message was sent.");
      } else {
        setStatus(data.error || "Your message could not be sent. Please try again.");
      }
    } catch {
      setStatus("Your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <h2 className="section-title" id="contact-title">Contact us</h2>
        <form className="contact-form" method="post" action="/api/contact" onSubmit={submit} aria-busy={sending}>
          <label>
            Name
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} maxLength={3000} required />
          </label>
          <button className="btn btn-green" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
          <p role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
