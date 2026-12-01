import { defineField, defineType } from "sanity";

import { SECTION_OPTIONS, sectionTitle } from "./sections";

const LINK_TYPES = [
  { title: "Jump to a section of the page", value: "section" },
  { title: "Jump to the consulting inquiry form", value: "inquiry" },
  { title: "Book a call (uses the booking link in Site settings)", value: "booking" },
  { title: "Open the On The Mountain Resilience Project page", value: "mountainPage" },
  { title: "Email me (uses the email in Site settings)", value: "email" },
  { title: "Call me (uses the phone in Site settings)", value: "phone" },
  { title: "LinkedIn profile", value: "linkedin" },
  { title: "Résumé PDF", value: "resume" },
  { title: "Another web address", value: "url" },
];

export const button = defineType({
  name: "button",
  title: "Button",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Button text",
      type: "string",
      validation: (R) => R.required().max(40),
    }),
    defineField({
      name: "linkType",
      title: "What it does when clicked",
      type: "string",
      options: { list: LINK_TYPES, layout: "radio" },
      initialValue: "section",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "section",
      title: "Which section",
      type: "string",
      options: { list: SECTION_OPTIONS },
      hidden: ({ parent }) => parent?.linkType !== "section",
      validation: (R) =>
        R.custom((value, ctx) =>
          (ctx.parent as { linkType?: string })?.linkType === "section" && !value
            ? "Pick the section this button jumps to."
            : true
        ),
    }),
    defineField({
      name: "url",
      title: "Web address",
      type: "url",
      hidden: ({ parent }) => parent?.linkType !== "url",
      validation: (R) =>
        R.custom((value, ctx) =>
          (ctx.parent as { linkType?: string })?.linkType === "url" && !value
            ? "Add the web address this button opens."
            : true
        ),
    }),
    defineField({
      name: "style",
      title: "Style",
      type: "string",
      options: {
        list: [
          { title: "Main", value: "primary" },
          { title: "Secondary", value: "secondary" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "primary",
    }),
  ],
  preview: {
    select: { label: "label", linkType: "linkType", section: "section", url: "url", style: "style" },
    prepare: ({ label, linkType, section, url, style }) => ({
      title: label,
      subtitle: [
        style === "secondary" ? "Outline" : "Solid",
        linkType === "section"
          ? `→ ${sectionTitle(section)}`
          : linkType === "url"
            ? `→ ${url ?? "?"}`
            : `→ ${LINK_TYPES.find((t) => t.value === linkType)?.title.split(" (")[0] ?? linkType}`,
      ].join(" · "),
    }),
  },
});
