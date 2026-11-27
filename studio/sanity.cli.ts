import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET ?? "production",
  },
  studioHost: "jen-brewster",
  deployment: {
    appId: "uaf7ph5dfhale975mw6o8unx",
  },
});
