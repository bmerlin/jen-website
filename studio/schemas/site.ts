import { defineField, defineType } from "sanity";

import { SECTION_OPTIONS } from "./objects/sections";

export const site = defineType({
  name: "site",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "intro", title: "Intro & story", default: true },
    { name: "layout", title: "Buttons, menu & sections" },
    { name: "contact", title: "Contact details" },
  ],
  fields: [
    defineField({
      name: "name",
      group: "intro",
      title: "Your name",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "title",
      group: "intro",
      title: "Eyebrow / role title",
      description: "Shown above your name in the hero (e.g., 'Pharmaceutical Sales Representative').",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "tagline",
      group: "intro",
      title: "Hero tagline",
      description: "The big serif sentence under your name.",
      type: "text",
      rows: 3,
      validation: (R) => R.required(),
    }),
    defineField({
      name: "pivotStatement",
      group: "intro",
      title: "Pivot statement (pull quote)",
      description: "The italicized quote at the top of the Story section.",
      type: "text",
      rows: 3,
      validation: (R) => R.required(),
    }),
    defineField({
      name: "description",
      group: "intro",
      title: "Story paragraph",
      description: "The paragraph after the pull quote — the 'why pharma' explanation.",
      type: "text",
      rows: 6,
      validation: (R) => R.required(),
    }),
    defineField({
      name: "experienceHeading",
      // Superseded by Sections → Experience → Heading; kept so old data still
      // reads as a fallback, hidden so there's only one place to edit it.
      hidden: true,
      title: "Experience section heading",
      description: "The big serif sentence at the top of the Experience section (e.g., 'Fifteen plus years of commercial leadership.').",
      type: "string",
    }),
    defineField({
      name: "location",
      group: "contact",
      title: "Location",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "email",
      group: "contact",
      title: "Email",
      type: "string",
      validation: (R) => R.required().email(),
    }),
    defineField({
      name: "phone",
      group: "contact",
      title: "Phone (optional)",
      type: "string",
    }),
    defineField({
      name: "linkedin",
      group: "contact",
      title: "LinkedIn URL (optional)",
      type: "url",
    }),
    defineField({
      name: "resumeUrl",
      group: "contact",
      title: "Resume PDF URL (optional)",
      description: "Public URL to a downloadable resume PDF.",
      type: "url",
    }),
    defineField({
      name: "heroButtons",
      group: "layout",
      title: "Buttons under your name",
      description: "The buttons in the top (hero) area. Drag to reorder; the first one is usually solid.",
      type: "array",
      of: [{ type: "button" }],
      validation: (R) => R.max(3),
    }),
    defineField({
      name: "navLinks",
      group: "layout",
      title: "Top menu",
      description: "Links in the bar at the top of the page. Drag to reorder. Links to hidden sections are skipped automatically.",
      type: "array",
      of: [{ type: "navLink" }],
      validation: (R) => R.max(6),
    }),
    defineField({
      name: "sections",
      group: "layout",
      title: "Page sections",
      description: "Drag to change the order sections appear in. Open one to rename it, hide it, or add buttons.",
      type: "array",
      of: [{ type: "pageSection" }],
      validation: (R) =>
        R.custom((value?: { key?: string }[]) => {
          const keys = (value ?? []).map((v) => v.key).filter(Boolean);
          const dupe = keys.find((k, i) => keys.indexOf(k) !== i);
          if (dupe) {
            const title = SECTION_OPTIONS.find((o) => o.value === dupe)?.title;
            return `"${title}" is listed twice — each section can only appear once.`;
          }
          return true;
        }),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "title" },
  },
});
