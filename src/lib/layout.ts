import type { ButtonConfig, NavLinkConfig, SectionConfig, SectionKey, SiteConfig } from "@/sanity/types";

// Fallbacks mirror the copy that was hard-coded before the layout moved into
// Sanity, so the site renders identically when a field is left blank.
export type ResolvedSection = SectionConfig & { eyebrow: string; heading: string };

export const DEFAULT_SECTIONS: ResolvedSection[] = [
  {
    key: "story",
    eyebrow: "The Story",
    heading: "Why pharmaceutical sales. Why now.",
    body:
      "Pharmaceutical sales asks for a specific intersection: scientific literacy a clinician will respect, and the discipline of consultative, relationship-driven selling. I’ve been building both ends of that intersection for the better part of a decade — first by training, then by practice, and now by choice.",
  },
  { key: "metrics", eyebrow: "By the Numbers", heading: "A track record of revenue, relationships, and reach." },
  { key: "experience", eyebrow: "Experience", heading: "Fifteen plus years of commercial leadership." },
  { key: "education", eyebrow: "Education", heading: "A clinical foundation, not a career-change crash course." },
  { key: "skills", eyebrow: "Capabilities", heading: "What I bring to a territory." },
  { key: "testimonials", eyebrow: "References", heading: "What collaborators say." },
  { key: "consulting", eyebrow: "Consulting", heading: "" },
  { key: "mountain", eyebrow: "On The Mountain Resilience Project", heading: "" },
  {
    key: "contact",
    eyebrow: "Contact",
    heading: "Ready to talk territory.",
    body:
      "For recruiters, hiring managers, and district managers — the fastest way to reach me is email. I respond within one business day.",
  },
];

export const DEFAULT_HERO_BUTTONS: ButtonConfig[] = [
  { label: "Get in touch", linkType: "section", section: "contact", style: "primary" },
  { label: "Read the pivot story", linkType: "section", section: "story", style: "secondary" },
];

export const DEFAULT_NAV: NavLinkConfig[] = [
  { label: "Story", section: "story" },
  { label: "Experience", section: "experience" },
  { label: "Education", section: "education" },
  { label: "Contact", section: "contact" },
];

const defaultFor = (key: SectionKey) => DEFAULT_SECTIONS.find((d) => d.key === key)!;

// Sections in Jen's chosen order, hidden ones dropped. Until she has set up
// sections in the Studio, the original layout and copy are used. Once she has,
// her fields are taken as written — a blank heading means no heading, not the
// old default (which would resurface retired copy).
export function resolveSections(site: SiteConfig): ResolvedSection[] {
  const configured = Boolean(site.sections?.length);
  const chosen: SectionConfig[] = configured ? site.sections! : DEFAULT_SECTIONS;
  const seen = new Set<SectionKey>();
  return chosen
    .filter((s) => s.key && defaultFor(s.key) && !seen.has(s.key) && seen.add(s.key))
    .filter((s) => !s.hidden)
    .map((s) => {
      if (configured) return { ...s, eyebrow: s.eyebrow ?? "", heading: s.heading ?? "" };
      const legacyHeading = s.key === "experience" ? site.experienceHeading : undefined;
      return { ...s, heading: legacyHeading || s.heading || "", eyebrow: s.eyebrow ?? "" };
    });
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
