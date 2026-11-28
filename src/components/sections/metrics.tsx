import { SiteButtons } from "@/components/site-buttons";
import type { Metric } from "@/sanity/types";

import type { SectionProps } from "./types";

export function MetricsBand({
  config,
  site,
  visible,
  metrics,
}: SectionProps & { metrics: Metric[] }) {
  return (
    <section id="metrics" className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((m) => (
            <div key={m._id} className="bg-card p-6">
              <p className="font-serif text-5xl leading-none tracking-tight text-primary">
                {m.value}
              </p>
              <p className="mt-3 text-sm font-medium">{m.label}</p>
              {m.context && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {m.context}
                </p>
              )}
            </div>
          ))}
        </div>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}
