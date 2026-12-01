import { defineField, defineType } from "sanity";

import { SECTION_OPTIONS, sectionTitle } from "./sections";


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
      name: "subheading",
      title: "Subheading",
      description: "Optional line under the heading.",
      type: "string",
    }),
    defineField({
      name: "body",
      title: "Paragraphs (plain)",
      description: "Simple text. Leave a blank line between paragraphs. Use 'Rich text' below instead if you need subheadings, bold, or links.",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "items",
      title: "List",
      description: "Optional short list (e.g. the kinds of organizations you work with). Drag to reorder.",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "richBody",
      title: "Rich text",
      description: "Paragraphs with subheadings, bullet lists, bold, and links. Shown after the plain paragraphs.",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Subheading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [{ title: "Bullets", value: "bullet" }],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [{ name: "href", title: "Web address", type: "url" }],
              },
            ],
          },
        },
      ],
    }),
    defineField({
      name: "table",
      title: "Two-column table",
      description: "Optional — e.g., services and what each looks like.",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        { name: "leftHeader", title: "Left column header", type: "string" },
        { name: "rightHeader", title: "Right column header", type: "string" },
        {
          name: "rows",
          title: "Rows",
          type: "array",
          of: [
            {
              type: "object",
              name: "tableRow",
              fields: [
                { name: "term", title: "Left", type: "string", validation: (R) => R.required() },
                { name: "detail", title: "Right", type: "text", rows: 3 },
              ],
              preview: { select: { title: "term", subtitle: "detail" } },
            },
          ],
        },
      ],
    }),
    defineField({
      name: "footnote",
      title: "Small note at the end",
      description: "Optional. Shown in small text under a thin line (e.g. where to go for counseling services).",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "footnoteUrl",
      title: "Small note link",
      description: "Optional. A web address to link from the note (e.g. L’esprit’s website).",
      type: "url",
    }),
    defineField({
      name: "footnoteLinkText",
      title: "Words to link in the note",
      description: "Copy the exact words from the note to turn into the link. Blank links the whole note.",
      type: "string",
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
