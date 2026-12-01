// The page sections Jen can reorder, hide, and retitle. The keys double as the
// on-page anchor IDs (#story, #contact, …) — keep in sync with
// src/lib/sections.ts on the site side.
export const SECTION_OPTIONS = [
  { title: "About / Story", value: "story" },
  { title: "By the Numbers", value: "metrics" },
  { title: "Experience", value: "experience" },
  { title: "Education", value: "education" },
  { title: "Capabilities", value: "skills" },
  { title: "References", value: "testimonials" },
  { title: "Who I Partner With", value: "partners" },
  { title: "Consulting", value: "consulting" },
  { title: "On The Mountain Resilience Project", value: "mountain" },
  { title: "Contact", value: "contact" },
];

// Menu links can also jump to the top of the page or open the separate
// On The Mountain page.
export const MOUNTAIN_PAGE = "page:on-the-mountain";
export const NAV_TARGETS = [
  { title: "Top of page (Home)", value: "top" },
  ...SECTION_OPTIONS,
  { title: "On The Mountain Resilience Project page", value: MOUNTAIN_PAGE },
];

export const sectionTitle = (key?: string) =>
  NAV_TARGETS.find((o) => o.value === key)?.title ?? key ?? "Section";
