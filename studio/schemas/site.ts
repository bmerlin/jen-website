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
      name: "browserTitle",
      group: "intro",
      title: "Browser tab title",
      description: "What shows in the browser tab and in Google results. Leave blank to use 'Name · Title'.",
      type: "string",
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
      name: "titleLine2",
      group: "intro",
      title: "Second title line (optional)",
      description: "A second small line under the first, for a second role.",
      type: "string",
    }),
    defineField({
      name: "tagline",
      group: "intro",
      title: "Hero intro",
      description: "The serif text under your name. A sentence shows large; a longer paragraph shows smaller.",
      type: "text",
      rows: 3,
      validation: (R) => R.required(),
    }),
    defineField({
      name: "pivotStatement",
      group: "intro",
      title: "Story pull quote (optional)",
      description: "An italic quote at the top of the About / Story section.",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "description",
      group: "intro",
      title: "Search description (optional)",
      description: "One or two sentences Google and link previews show under the page title. Not shown on the page itself.",
      type: "text",
      rows: 4,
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
      name: "inquiryHeading",
      group: "contact",
      title: "Inquiry form heading",
      type: "string",
    }),
    defineField({
      name: "inquiryText",
      group: "contact",
      title: "Inquiry form intro",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "inquiryNeeds",
      group: "contact",
      title: "“What do you need help with?” choices",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "bookingUrl",
      group: "contact",
      title: "Booking link (optional)",
      description: "A Calendly or Google Calendar booking page. When set, the inquiry form shows “Or book a 20-minute call”.",
      type: "url",
    }),
    defineField({
      name: "formEndpoint",
      group: "contact",
      title: "Form service address (optional)",
      description:
        "Leave blank and the forms open the visitor’s email app with a pre-filled message to you. Paste a form service address (e.g. from Formspree) to have forms submit directly instead.",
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
      name: "navButton",
      group: "layout",
      title: "Button at the end of the top menu",
      description: "Optional (e.g. “Book a call”).",
      type: "button",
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
