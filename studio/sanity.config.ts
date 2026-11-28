import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { schemaTypes } from "./schemas";

// One-of-a-kind documents: no "create new", duplicate or delete.
const SINGLETONS = ["site", "mountainPage"];

export default defineConfig({
  name: "jen-website",
  title: "Jen Leigh Brewster — Website",

  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET ?? "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Singleton: there's only one Site doc.
            S.listItem()
              .title("Site settings")
              .id("site")
              .child(
                S.document().schemaType("site").documentId("site").title("Site settings")
              ),
            S.listItem()
              .title("On The Mountain page")
              .id("mountainPage")
              .child(
                S.document()
                  .schemaType("mountainPage")
                  .documentId("mountainPage")
                  .title("On The Mountain page")
              ),
            S.divider(),
            S.documentTypeListItem("metric").title("Metrics"),
            S.documentTypeListItem("experience").title("Experience"),
            S.documentTypeListItem("education").title("Education"),
            S.documentTypeListItem("skillGroup").title("Skill groups"),
            S.documentTypeListItem("testimonial").title("Testimonials"),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Hide singletons from the global "create new" menu.
    templates: (templates) =>
      templates.filter((t) => !SINGLETONS.includes(t.schemaType)),
  },

  document: {
    // Disable "Duplicate" and "Delete" actions on singletons.
    actions: (input, context) =>
      SINGLETONS.includes(context.schemaType)
        ? input.filter(
            ({ action }) => action !== "duplicate" && action !== "delete"
          )
        : input,
  },
});
