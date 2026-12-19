"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const topic = String(data.get("topic") || "Engineering inquiry");
    const message = String(data.get("message") || "");
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const destination = topic === "Security report" ? site.securityEmail : site.email;
    window.location.href = `mailto:${destination}?subject=${encodeURIComponent(
      `[Paimon Finance Tech] ${topic}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form panel" onSubmit={onSubmit} data-reveal>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Topic
        <select name="topic" defaultValue="Engineering inquiry">
          <option>Engineering inquiry</option>
          <option>Infrastructure partnership</option>
          <option>Security report</option>
          <option>Documentation or integration</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" required />
      </label>
      <button className="btn btn-primary" type="submit" data-magnetic>
        Open email draft
      </button>
      {sent ? (
        <p className="note">
          Your mail client should open with the draft. If it does not, write
          directly to {site.email}.
        </p>
      ) : null}
    </form>
  );
}
