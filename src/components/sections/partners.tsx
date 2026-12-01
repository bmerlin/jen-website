import { SiteButtons } from "@/components/site-buttons";
import { paragraphs } from "@/lib/layout";

import { CONTAINER, EYEBROW, H2, SECTION_PAD } from "./styles";
import type { SectionProps } from "./types";

// "Who I Partner With": intro text plus a short list of organization types,
// set on gold rules (no filled boxes).
export function PartnersSection({ config, site, visible }: SectionProps) {
  const items = config.items ?? [];
  return (
    <section id="partners" className="border-t border-border">
      <div className={`${CONTAINER} ${SECTION_PAD} flex flex-wrap gap-x-16 gap-y-10`}>
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
          {config.eyebrow && <p className={EYEBROW}>{config.eyebrow}</p>}
          {config.heading && <h2 className={H2}>{config.heading}</h2>}
          {config.subheading && <p className="font-serif text-xl text-ink">{config.subheading}</p>}
        </div>
        <div className="flex min-w-0 max-w-[640px] flex-[2_1_480px] flex-col gap-[18px] text-[17px] leading-relaxed">
          {paragraphs(config.body).map((p) => (
            <p key={p}>{p}</p>
          ))}
          {items.length > 0 && (
            <ul className="grid gap-x-8 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
              {items.map((item) => (
                <li key={item} className="flex items-baseline gap-3 border-b border-border py-3 text-body">
                  <span aria-hidden className="h-px w-4 shrink-0 translate-y-[-4px] bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          <SiteButtons buttons={config.buttons} site={site} visible={visible} className="pt-2" />
        </div>
      </div>
    </section>
  );
}
