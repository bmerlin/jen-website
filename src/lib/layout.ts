import {
  MOUNTAIN_PAGE,
  MOUNTAIN_PATH,
  type ButtonConfig,
  type NavLinkConfig,
  type SectionConfig,
  type SectionKey,
  type SiteConfig,
} from "@/sanity/types";

// Anchor of the consulting inquiry form (inside the Consulting section).
export const INQUIRY_ID = "consulting-contact";

// Where a menu link goes: a section anchor, or the separate project page.
export const navHref = (target: string) => (target === MOUNTAIN_PAGE ? MOUNTAIN_PATH : `#${target}`);
export const navTargetVisible = (target: string, visible: Set<string>) =>
  target === MOUNTAIN_PAGE || visible.has(target);

// Fallbacks used only if Site settings has no sections configured (e.g. a
// fresh dataset). Neutral on purpose: labels and order only, no copy — the
// words live in Sanity.
export type ResolvedSection = SectionConfig & { eyebrow: string; heading: string };

const neutral = (key: SectionKey, eyebrow: string): ResolvedSection => ({ key, eyebrow, heading: "" });

export const DEFAULT_SECTIONS: ResolvedSection[] = [
  neutral("story", "About"),
  neutral("experience", "Experience"),
  neutral("metrics", "Results"),
  neutral("education", "Education"),
  neutral("skills", "Capabilities"),
  neutral("partners", "Who I Partner With"),
  neutral("consulting", "Consulting"),
  neutral("mountain", "On The Mountain Resilience Project"),
  neutral("testimonials", "References"),
  neutral("contact", "Contact"),
];

export const DEFAULT_HERO_BUTTONS: ButtonConfig[] = [
  { label: "Get in touch", linkType: "section", section: "contact", style: "primary" },
];

export const DEFAULT_NAV: NavLinkConfig[] = [
  { label: "About", section: "story" },
  { label: "Experience", section: "experience" },
  { label: "Contact", section: "contact" },
];

const defaultFor = (key: SectionKey) => DEFAULT_SECTIONS.find((d) => d.key === key)!;

// Sections in Jen's chosen order, hidden ones dropped, fields taken as written
// (a blank heading means no heading). Falls back to DEFAULT_SECTIONS only when
// nothing is configured.
export function resolveSections(site: SiteConfig): ResolvedSection[] {
  const chosen: SectionConfig[] = site.sections?.length ? site.sections : DEFAULT_SECTIONS;
  const seen = new Set<SectionKey>();
  return chosen
    .filter((s) => s.key && defaultFor(s.key) && !seen.has(s.key) && seen.add(s.key))
    .filter((s) => !s.hidden)
    .map((s) => ({ ...s, eyebrow: s.eyebrow ?? "", heading: s.heading ?? "" }));
}

// Plain-text paragraphs: blank lines separate paragraphs.
export const paragraphs = (text?: string) =>
  (text ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

// Where a button goes, or null if it can't go anywhere (missing phone, hidden
// section, …) — those buttons are skipped rather than rendered broken.
export function buttonHref(b: ButtonConfig, site: SiteConfig, visible: Set<string>) {
  switch (b.linkType) {
    case "section":
      return b.section && visible.has(b.section) ? `#${b.section}` : null;
    case "inquiry":
      return visible.has("consulting") ? `#${INQUIRY_ID}` : null;
    case "booking":
      return site.bookingUrl ?? null;
    case "mountainPage":
      return MOUNTAIN_PATH;
    case "email":
      return site.email ? `mailto:${site.email}` : null;
    case "phone":
      return site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : null;
    case "linkedin":
      return site.linkedin ?? null;
    case "resume":
      return site.resumeUrl ?? null;
    case "url":
      return b.url ?? null;
    default:
      return null;
  }
}

export const isExternal = (href: string) => /^https?:\/\//.test(href);
