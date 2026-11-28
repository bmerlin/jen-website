import Image from "next/image";

import { SiteButtons } from "@/components/site-buttons";
import { paragraphs } from "@/lib/layout";

import { CONTAINER } from "./styles";
import type { SectionProps } from "./types";

// The bridge to the black-and-gold /on-the-mountain page.
export function MountainBanner({ config, site, visible }: SectionProps) {
  return (
    <section id="mountain" className="bg-night text-night-text">
      <div className={`${CONTAINER} flex flex-wrap items-center gap-x-14 gap-y-8 py-16`}>
        <div className="min-w-0 max-w-[500px] flex-[1_1_380px]">
          <Image
            src="/otm-logo-black.webp"
            alt="On The Mountain Resilience Project"
            width={867}
            height={423}
            className="h-auto w-full [mask-image:radial-gradient(ellipse_at_center,#000_62%,transparent_100%)]"
          />
        </div>
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
          {config.eyebrow && (
            <p className="text-[13px] uppercase tracking-[0.22em] text-gold-muted">{config.eyebrow}</p>
          )}
          {config.heading && (
            <h2 className="font-serif text-[30px] font-medium leading-tight text-gold text-balance">{config.heading}</h2>
          )}
          {paragraphs(config.body).map((p) => (
            <p key={p} className="text-lg">
              {p}
            </p>
          ))}
          <SiteButtons buttons={config.buttons} site={site} visible={visible} onDark className="pt-1" />
        </div>
      </div>
    </section>
  );
}
