import { RichText } from "@/components/rich-text";
import { SiteButtons } from "@/components/site-buttons";
import { paragraphs } from "@/lib/layout";

import type { SectionProps } from "./types";

export function PivotNarrative({ config, site, visible }: SectionProps) {
  return (
    <section id="story" className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 sm:grid-cols-[1fr_2fr] sm:py-28">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {config.eyebrow}
          </p>
          {config.heading && (
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              {config.heading}
            </h2>
          )}
        </div>
        <div className="space-y-6 text-base leading-7 text-foreground/85">
          {site.pivotStatement && (
            <p className="font-serif text-2xl italic leading-snug text-foreground">
              &ldquo;{site.pivotStatement}&rdquo;
            </p>
          )}
          {paragraphs(config.body).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <RichText value={config.richBody} />
          <SiteButtons
            buttons={config.buttons}
            site={site}
            visible={visible}
            className="pt-2"
          />
        </div>
      </div>
    </section>
  );
}
