import { SiteButtons } from "@/components/site-buttons";
import type { Metric } from "@/sanity/types";

import { CONTAINER, EYEBROW, H2 } from "./styles";
import type { SectionProps } from "./types";

// Open figures on gold rules, no filled boxes.
export function MetricsBand({ config, site, visible, metrics }: SectionProps & { metrics: Metric[] }) {
  return (
    <section id="metrics" className="border-t border-border">
      <div className={`${CONTAINER} flex flex-col gap-8 py-14`}>
        {(config.eyebrow || config.heading) && (
          <div className="flex flex-col gap-3.5">
            {config.eyebrow && <p className={EYEBROW}>{config.eyebrow}</p>}
            {config.heading && <h2 className={H2}>{config.heading}</h2>}
          </div>
        )}
        <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
          {metrics.map((m) => (
            <div key={m._id} className="flex flex-col gap-1.5 border-t-2 border-accent pt-4">
              <p className="font-serif text-[42px] leading-none text-ink">{m.value}</p>
              <p className="text-[15px] text-body">{m.context || m.label}</p>
            </div>
          ))}
        </div>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} className="" />
      </div>
    </section>
  );
}
