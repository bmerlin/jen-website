import { defineField, defineType } from "sanity";

// Singleton: the /on-the-mountain page. Every visible word lives here so Jen
// can edit it; the black-and-gold design and logo are in code.
export const mountainPage = defineType({
  name: "mountainPage",
  title: "On The Mountain page",
  type: "document",
  groups: [
    { name: "intro", title: "Title & story", default: true },
    { name: "research", title: "Research" },
    { name: "build", title: "What I want to build" },
    { name: "join", title: "Stay in touch" },
  ],
  fields: [
    defineField({
      name: "browserTitle",
      group: "intro",
      title: "Browser tab title",
      type: "string",
      initialValue: "On The Mountain Resilience Project",
    }),
    defineField({
      name: "tagline",
      group: "intro",
      title: "Line under the logo",
      type: "string",
    }),
    defineField({
      name: "location",
      group: "intro",
      title: "Location line",
      type: "string",
    }),
    defineField({
      name: "status",
      group: "intro",
      title: "Project status line",
      description: "Shown beside the “Join the list” button so people know what they’re signing up for.",
      type: "string",
    }),
    defineField({ name: "storyEyebrow", group: "intro", title: "Story label", type: "string" }),
    defineField({
      name: "storyQuote",
      group: "intro",
      title: "Story opening line (large gold text)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "storyBody",
      group: "intro",
      title: "Story paragraphs",
      description: "Leave a blank line between paragraphs.",
      type: "text",
      rows: 10,
    }),
    defineField({ name: "researchEyebrow", group: "research", title: "Research label", type: "string" }),
    defineField({
      name: "researchStats",
      group: "research",
      title: "Research figures",
      type: "array",
      validation: (R) => R.max(4),
      of: [
        {
          type: "object",
          name: "researchStat",
          fields: [
            { name: "value", title: "Big figure (e.g. 8 in 10)", type: "string", validation: (R) => R.required() },
            { name: "text", title: "What it means", type: "text", rows: 3 },
            { name: "url", title: "Link to the study", type: "url" },
            { name: "linkLabel", title: "Link text", type: "string", initialValue: "Read the study" },
          ],
          preview: { select: { title: "value", subtitle: "text" } },
        },
      ],
    }),
    defineField({
      name: "researchBody",
      group: "research",
      title: "Research paragraphs",
      description: "Leave a blank line between paragraphs.",
      type: "text",
      rows: 6,
    }),
    defineField({ name: "buildEyebrow", group: "build", title: "Section label", type: "string" }),
    defineField({ name: "buildHeading", group: "build", title: "Heading", type: "string" }),
    defineField({
      name: "buildItems",
      group: "build",
      title: "Programs",
      type: "array",
      validation: (R) => R.max(4),
      of: [
        {
          type: "object",
          name: "buildItem",
          fields: [
            { name: "title", title: "Title (e.g. For adolescents)", type: "string", validation: (R) => R.required() },
            { name: "body", title: "Description", type: "text", rows: 4 },
          ],
          preview: { select: { title: "title", subtitle: "body" } },
        },
      ],
    }),
    defineField({ name: "joinHeading", group: "join", title: "Heading", type: "string" }),
    defineField({ name: "joinBody", group: "join", title: "Intro paragraph", type: "text", rows: 3 }),
    defineField({
      name: "joinOptions",
      group: "join",
      title: "“I’m interested in” choices",
      description:
        "Keep these to partners and supporters. Don’t add an option for people seeking services — this list must not collect health information.",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "joinButton", group: "join", title: "Button text", type: "string" }),
    defineField({ name: "privacyNote", group: "join", title: "Privacy line", type: "string" }),
    defineField({
      name: "crisisNote",
      group: "join",
      title: "Safety notice",
      description: "Shown under the sign-up. Keep the 988 crisis line in it.",
      type: "text",
      rows: 3,
    }),
  ],
  preview: { prepare: () => ({ title: "On The Mountain page" }) },
});
