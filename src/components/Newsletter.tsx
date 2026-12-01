"use client";

import { useState, type FormEvent } from "react";

export default function Newsletter() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  const [msg, setMsg] = useState("");

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("busy");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setState("done");
      setMsg("You are on the list.");
      form.reset();
    } catch (err) {
      setState("fail");
      setMsg(err instanceof Error && err.message ? err.message : "That did not go through. Please try again.");
    }
  };

  return (
    <form className="news" onSubmit={send} noValidate>
      <label htmlFor="news-email" className="sr">
        Email address
      </label>
      <input id="news-email" name="email" type="email" placeholder="Your email address" autoComplete="email" required />
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-ink" type="submit" disabled={state === "busy"}>
        Subscribe
      </button>
      <p role="status">{msg}</p>
    </form>
  );
}
