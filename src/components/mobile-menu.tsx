"use client";

import { useEffect, useState } from "react";

import { isExternal } from "@/lib/layout";

// Phone/tablet menu: a button that opens the section links as a panel under
// the sticky bar. Closes on link tap, Escape, or when widened past lg.
export function MobileMenu({ links }: { links: { key: string; href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  if (!links.length) return null;
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="-mr-2 inline-flex h-10 items-center gap-2 rounded-md px-2 text-sm text-body hover:text-ink"
      >
        <span aria-hidden className="relative block h-3 w-4">
          <span
            className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`}
          />
        </span>
        Menu
      </button>
      {open && (
        <ul
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-border bg-background px-6 py-3 shadow-sm"
        >
          {links.map((l) => (
            <li key={l.key}>
              <a
                href={l.href}
                {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={() => setOpen(false)}
                className="block py-3 text-base text-body hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
