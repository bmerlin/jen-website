import Image from "next/image";

import { SiteButtons } from "@/components/site-buttons";
import { DEFAULT_HERO_BUTTONS } from "@/lib/layout";
import type { SiteConfig } from "@/sanity/types";

export function Hero({ site, visible }: { site: SiteConfig; visible: Set<string> }) {
  return (
    <section id="top" className="border-b border-border/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 sm:py-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {site.title}
          </p>
          {site.titleLine2 && (
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-primary/80">
              {site.titleLine2}
            </p>
          )}
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            {site.name}
          </h1>
          {/* A one-line tagline shows large; a full paragraph steps down a size. */}
          <p
            className={`mt-8 max-w-xl font-serif leading-snug text-foreground/90 ${
              site.tagline.length > 160
                ? "text-xl sm:text-2xl"
                : "text-2xl sm:text-3xl"
            }`}
          >
            {site.tagline}
          </p>
          <SiteButtons
            buttons={
              site.heroButtons?.length ? site.heroButtons : DEFAULT_HERO_BUTTONS
            }
            site={site}
            visible={visible}
          />
        </div>
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-foreground/5 lg:aspect-auto lg:min-h-[500px]">
          <Image
            src="/portrait-jen.webp"
            alt={`${site.name}, ${site.title}`}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
