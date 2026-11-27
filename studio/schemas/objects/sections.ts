// The page sections Jen can reorder, hide, and retitle. The keys double as the
// on-page anchor IDs (#story, #contact, …) — keep in sync with
// src/lib/sections.ts on the site side.
export const SECTION_OPTIONS = [
  { title: "Story", value: "story" },
  { title: "By the Numbers", value: "metrics" },
  { title: "Experience", value: "experience" },
  { title: "Education", value: "education" },
  { title: "Capabilities", value: "skills" },
  { title: "References", value: "testimonials" },
  { title: "Contact", value: "contact" },
];

export const sectionTitle = (key?: string) =>
  SECTION_OPTIONS.find((o) => o.value === key)?.title ?? key ?? "Section";
