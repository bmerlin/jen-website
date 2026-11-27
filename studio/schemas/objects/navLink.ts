import { defineField, defineType } from "sanity";

import { SECTION_OPTIONS, sectionTitle } from "./sections";

export const navLink = defineType({
  name: "navLink",
  title: "Menu link",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Link text",
      type: "string",
      validation: (R) => R.required().max(24),
    }),
    defineField({
      name: "section",
      title: "Jumps to",
      type: "string",
      options: { list: SECTION_OPTIONS },
      validation: (R) => R.required(),
    }),
  ],
  preview: {
    select: { label: "label", section: "section" },
    prepare: ({ label, section }) => ({ title: label, subtitle: `→ ${sectionTitle(section)}` }),
  },
});
