"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  const [msg, setMsg] = useState("");

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("busy");
    setMsg("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      form.reset();
      setState("done");
      setMsg("Thank you. Your message is saved and we will get back to you.");
    } catch (err) {
      setState("fail");
      setMsg(err instanceof Error && err.message ? err.message : "That did not go through. Please try again.");
    }
  };

  return (
    <form className="contact-form" onSubmit={send}>
      <p className="field">
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" name="name" autoComplete="name" required maxLength={80} />
      </p>
      <p className="field">
        <label htmlFor="c-email">Your email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" required maxLength={120} />
      </p>
      <p className="field">
        <label htmlFor="c-subject">Subject</label>
        <input id="c-subject" name="subject" required maxLength={120} />
      </p>
      <p className="field">
        <label htmlFor="c-message">Your message</label>
        <textarea id="c-message" name="message" rows={5} required maxLength={3000} />
      </p>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-ink" type="submit" disabled={state === "busy"}>
        {state === "busy" ? "Sending" : "Send message"}
      </button>
      <p role="status" className={state === "fail" ? "field-e" : "field-ok"}>
        {msg}
      </p>
    </form>
  );
}
