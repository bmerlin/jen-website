"use client";

import { useState } from "react";

import { buttonClass } from "@/components/site-buttons";

// Partners & supporters list for On The Mountain Resilience Project. No
// free-text field on purpose: this must never collect health information.
// Without a form-service address it opens the visitor's email app with a
// pre-filled message (subject starts "[On The Mountain Resilience Project]").
export function JoinForm({
  email,
  options,
  buttonLabel,
  endpoint,
}: {
  email: string;
  options: string[];
  buttonLabel: string;
  endpoint?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const from = String(data.get("email") ?? "").trim();
    const interest = String(data.get("interest") ?? "").trim();
    const subject = "[On The Mountain Resilience Project] Partners & supporters list";

    if (endpoint) {
      setStatus("sending");
      try {
        data.append("_subject", subject);
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        setStatus(res.ok ? "sent" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }
    const body = `Please add me to the partners and supporters list.\n\nEmail: ${from}\nInterested in: ${interest || "Not specified"}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (status === "sent") {
    return <p className="text-lg text-gold">Thank you. You’re on the list.</p>;
  }

  const field = "min-h-12 rounded-[2px] border border-gold/45 bg-night px-3.5 text-base text-[#f5efe3]";
  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-[580px] flex-wrap justify-center gap-3 pt-2">
      <label htmlFor="join-email" className="sr-only">
        Email address
      </label>
      <input
        id="join-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.org"
        className={`${field} min-w-0 flex-[1_1_260px] placeholder:text-gold-muted/70`}
      />
      {options.length > 0 && (
        <>
          <label htmlFor="join-interest" className="sr-only">
            I’m interested in
          </label>
          <select id="join-interest" name="interest" className={`${field} flex-[0_1_200px]`}>
            {options.map((o, i) =>
              // A first choice ending in "…" (e.g. "I’m interested in…") is a prompt, not an answer.
              i === 0 && /(…|\.\.\.)$/.test(o) ? (
                <option key={o} value="">
                  {o}
                </option>
              ) : (
                <option key={o}>{o}</option>
              ),
            )}
          </select>
        </>
      )}
      <button type="submit" disabled={status === "sending"} className={`${buttonClass("primary", true)} cursor-pointer`}>
        {status === "sending" ? "Sending…" : buttonLabel}
      </button>
      {!endpoint && <p className="w-full text-sm text-gold-muted">Opens your email app with your sign-up ready to send.</p>}
      {status === "error" && (
        <p className="w-full text-sm text-[#f0b4a8]">That didn’t go through. Please email {email} directly.</p>
      )}
    </form>
  );
}
