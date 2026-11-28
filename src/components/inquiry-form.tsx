"use client";

import { useState } from "react";

import { buttonClass } from "@/components/site-buttons";

// Consulting inquiry. With a form-service address set in Site settings it
// submits there; otherwise it opens the visitor's email app with a pre-filled
// message whose subject starts "[Consulting inquiry]" (for a Gmail filter).
export function InquiryForm({
  email,
  needs,
  endpoint,
}: {
  email: string;
  needs: string[];
  endpoint?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    if (endpoint) {
      setStatus("sending");
      try {
        data.append("_subject", `[Consulting inquiry] ${get("organization") || get("name")}`);
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        setStatus(res.ok ? "sent" : "error");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = `[Consulting inquiry] ${get("organization") || get("name") || "New inquiry"}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Organization: ${get("organization")}`,
      `Looking for help with: ${get("need")}`,
      "",
      get("details"),
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (status === "sent") {
    return (
      <p className="min-w-0 flex-[2_1_420px] self-center text-lg text-body">
        Thank you. Your message is on its way, and I’ll reply within one business day.
      </p>
    );
  }

  const field =
    "min-h-11 rounded-[2px] border border-input bg-white px-3 text-base text-foreground placeholder:text-muted-foreground/70";
  const label = "flex flex-col gap-1.5 text-sm text-body";

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 flex-[2_1_420px] gap-4 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
      <label htmlFor="inq-name" className={label}>
        Name
        <input id="inq-name" name="name" type="text" required autoComplete="name" className={field} />
      </label>
      <label htmlFor="inq-email" className={label}>
        Email
        <input id="inq-email" name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label htmlFor="inq-org" className={label}>
        Organization
        <input id="inq-org" name="organization" type="text" autoComplete="organization" className={field} />
      </label>
      {needs.length > 0 && (
        <label htmlFor="inq-need" className={label}>
          What do you need help with?
          <select id="inq-need" name="need" className={field}>
            {needs.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      )}
      <label htmlFor="inq-details" className={`${label} col-span-full`}>
        A few details
        <textarea id="inq-details" name="details" rows={3} className={`${field} resize-y py-2.5`} />
      </label>
      <div className="col-span-full flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" disabled={status === "sending"} className={`${buttonClass("primary")} cursor-pointer`}>
          {status === "sending" ? "Sending…" : endpoint ? "Send inquiry" : "Open email draft"}
        </button>
        {!endpoint && <span className="text-sm text-muted-foreground">Opens your email app with your message ready to send.</span>}
        {status === "error" && (
          <span className="text-sm text-destructive">That didn’t go through. Please email {email} directly.</span>
        )}
      </div>
    </form>
  );
}
