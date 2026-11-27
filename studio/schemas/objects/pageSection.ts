import { defineField, defineType } from "sanity";

import { SECTION_OPTIONS, sectionTitle } from "./sections";

// Bodies only render for sections whose layout has a paragraph slot.
const HAS_BODY = ["story", "contact"];

export const pageSection = defineType({
  name: "pageSection",
  title: "Section",
  type: "object",
  fields: [
    defineField({
      name: "key",
      title: "Section",
      type: "string",
      options: { list: SECTION_OPTIONS },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "hidden",
      title: "Hide this section",
      description: "Turn on to take it off the site without deleting anything.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "eyebrow",
      title: "Small label",
      description: "The small capitals above the heading (e.g., 'EXPERIENCE').",
      type: "string",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      description: "The big serif sentence.",
      type: "string",
    }),
    defineField({
      name: "body",
      title: "Paragraph",
      type: "text",
      rows: 5,
      hidden: ({ parent }) => !HAS_BODY.includes(parent?.key),
    }),
    defineField({
      name: "buttons",
      title: "Buttons",
      description: "Optional buttons at the end of this section. Drag to reorder.",
      type: "array",
      of: [{ type: "button" }],
      validation: (R) => R.max(3),
    }),
  ],
  preview: {
    select: { key: "key", heading: "heading", hidden: "hidden" },
    prepare: ({ key, heading, hidden }) => ({
      title: `${sectionTitle(key)}${hidden ? " (hidden)" : ""}`,
      subtitle: heading,
    }),
  },
});
