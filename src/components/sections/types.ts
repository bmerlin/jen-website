import type { ResolvedSection } from "@/lib/layout";
import type { SiteConfig } from "@/sanity/types";

export type SectionProps = {
  config: ResolvedSection;
  site: SiteConfig;
  visible: Set<string>;
};
