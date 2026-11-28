import { SiteButtons } from "@/components/site-buttons";
import { formatRange } from "@/lib/format";
import type { Experience } from "@/sanity/types";

import type { SectionProps } from "./types";

export function ExperienceSection({
  config,
  site,
  visible,
  experience,
}: SectionProps & { experience: Experience[] }) {
  return (
    <section
      id="experience"
      className="border-b border-border/60 bg-secondary/40"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <ol className="mt-12 space-y-10">
          {experience.map((role) => (
            <li
              key={role._id}
              className="grid gap-6 border-t border-border/70 pt-8 sm:grid-cols-[1fr_2fr]"
            >
              <div>
                <p className="font-serif text-xl leading-tight">
                  {role.company}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {role.location}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {formatRange(role.startDate, role.endDate)}
                </p>
              </div>
              <div>
                <p className="text-base font-medium">{role.role}</p>
                {role.summary && (
                  <p className="mt-3 text-sm leading-7 text-foreground/85">
                    {role.summary}
                  </p>
                )}
                <ul className="mt-4 space-y-2 text-sm leading-6 text-foreground/85">
                  {(role.highlights ?? []).map((h) => (
                    <li key={h} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-2 inline-block size-1 shrink-0 rounded-full bg-primary"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}
