import { SiteButtons } from "@/components/site-buttons";
import type { Testimonial } from "@/sanity/types";

import type { SectionProps } from "./types";

export function TestimonialsSection({
  config,
  site,
  visible,
  testimonials,
}: SectionProps & { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t._id}
              className="rounded-lg border border-border bg-card p-6"
            >
              <blockquote className="font-serif text-lg italic leading-snug">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {t.attribution}
                {t.relationship ? ` · ${t.relationship}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}
