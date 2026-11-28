import Image from "next/image";

import { SiteButtons } from "@/components/site-buttons";
import { DEFAULT_HERO_BUTTONS } from "@/lib/layout";
import type { SiteConfig } from "@/sanity/types";

import { CONTAINER } from "./styles";

export function Hero({ site, visible }: { site: SiteConfig; visible: Set<string> }) {
  return (
    <section id="top">
      <div className={`${CONTAINER} flex flex-wrap items-center gap-14 pb-[72px] pt-14`}>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          {site.location && (
            <div className="flex items-center gap-3.5">
              <span aria-hidden className="h-px w-10 bg-accent" />
              <span className="text-[13px] uppercase tracking-[0.22em] text-muted-foreground">
                {site.location}
              </span>
            </div>
          )}
          <h1 className="font-serif text-[44px] font-medium leading-[1.05] tracking-[0.02em] text-ink text-balance sm:text-[60px]">
            {site.name}
          </h1>
          <div className="flex flex-col gap-1 text-[15px] tracking-[0.06em] text-primary">
            <span className="font-semibold">{site.title}</span>
            {site.titleLine2 && (
              <span>
                <span className="sr-only">, </span>
                {site.titleLine2}
              </span>
            )}
          </div>
          <p className="max-w-[560px] text-[19px] leading-relaxed text-body">{site.tagline}</p>
          <SiteButtons
            buttons={site.heroButtons?.length ? site.heroButtons : DEFAULT_HERO_BUTTONS}
            site={site}
            visible={visible}
            className="pt-2"
          />
        </div>
        {/* Larger portrait with the gold offset frame Jen asked to keep. */}
        <div className="min-w-0 max-w-[540px] flex-[1_1_420px] pb-5 pr-5">
          <div className="relative aspect-[4/5]">
            <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 border border-accent" />
            <Image
              src="/portrait-jen.webp"
              alt={site.name}
              fill
              priority
              sizes="(min-width: 1024px) 540px, 100vw"
              className="relative rounded-[2px] object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
