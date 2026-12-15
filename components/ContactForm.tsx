"use client";

import { useState, type FormEvent } from "react";
import { careNeeds, consultationOptions, dialCodes, locations, referralSources, services } from "@/data/contact";

export default function ContactForm({ kind }: { kind: "guide" | "message" }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = { ...Object.fromEntries(fields), kind, services: fields.getAll("services") };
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
    <section className="section" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <a className="contact-back" href="/">Back to Bun &amp; Patty</a>
        <h1 className="section-title" id="contact-title">
          {kind === "guide" ? "Get the Free Care Planning Guide" : "Send us a Message"}
        </h1>
        <form className="contact-form" method="post" action="/api/contact" onSubmit={submit} aria-busy={sending}>
          {kind === "guide" ? (
          <>
          <div className="contact-fields-row">
            <label>
              Name *
              <input name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label>
              Phone Number *
              <input name="phone" type="tel" autoComplete="tel" maxLength={40} required />
            </label>
          </div>
          <label>
            Email Address *
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label>
            Care Need You Are Comparing
            <select name="careNeed" defaultValue="">
              <option value="">Select a care need (optional)</option>
              {careNeeds.map((need) => <option key={need}>{need}</option>)}
            </select>
          </label>
          <label>
            Preferred Start Timeline
            <input name="timeline" maxLength={150} placeholder="e.g., As soon as possible, Within 2 weeks, No rush…" />
          </label>
          <fieldset className="contact-preferences">
            <legend>How would you prefer to start?</legend>
            {consultationOptions.map((option) => (
              <label key={option}>
                <input name="consultation" type="radio" value={option} />
                {option}
              </label>
            ))}
          </fieldset>
          </>
          ) : (
            <>
              <div className="contact-fields-row">
                <label>First Name *<input name="firstName" autoComplete="given-name" maxLength={100} required /></label>
                <label>Last Name *<input name="lastName" autoComplete="family-name" maxLength={100} required /></label>
              </div>
              <div className="contact-fields-row">
                <label>
                  Country Code
                  <select name="dialCode" defaultValue="+1" autoComplete="tel-country-code">
                    {dialCodes.map((code) => <option key={code}>{code}</option>)}
                  </select>
                </label>
                <label>Phone Number *<input name="phone" type="tel" autoComplete="tel-national" maxLength={40} required /></label>
              </div>
              <div className="contact-fields-row">
                <label>Email Address *<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
                <label>How did you hear about us?
                  <select name="referral" defaultValue="">
                    <option value="">Select a source</option>
                    {referralSources.map((source) => <option key={source}>{source}</option>)}
                  </select>
                </label>
              </div>
              <label>Location
                <select name="location" defaultValue="">
                  <option value="">Select Location</option>
                  {locations.map((location) => <option key={location}>{location}</option>)}
                </select>
              </label>
              <fieldset className="contact-preferences">
                <legend>Select Services</legend>
                {services.map((service) => (
                  <label key={service}><input name="services" type="checkbox" value={service} />{service}</label>
                ))}
              </fieldset>
              <label>Message *
                <textarea name="message" rows={5} maxLength={3000} required />
              </label>
            </>
          )}
          <button className="btn btn-green" type="submit" disabled={sending}>
            {sending ? "Sending…" : kind === "guide" ? "Request the Guide" : "Send Message"}
          </button>
          <p role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
