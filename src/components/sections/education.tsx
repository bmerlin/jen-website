import { SiteButtons } from "@/components/site-buttons";
import { formatMonth } from "@/lib/format";
import type { Education } from "@/sanity/types";

import type { SectionProps } from "./types";

export function EducationSection({
  config,
  site,
  visible,
  education,
}: SectionProps & { education: Education[] }) {
  // With no heading, the two-column layout leaves an empty left column, so
  // stack the label above the entries and set them side by side instead.
  const stacked = !config.heading;
  return (
    <section id="education" className="border-b border-border/60">
      <div
        className={
          stacked
            ? "mx-auto max-w-5xl px-6 py-20 sm:py-24"
            : "mx-auto grid max-w-5xl gap-10 px-6 py-20 sm:grid-cols-[1fr_2fr] sm:py-24"
        }
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {config.eyebrow}
          </p>
          {config.heading && (
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              {config.heading}
            </h2>
          )}
          <SiteButtons
            buttons={config.buttons}
            site={site}
            visible={visible}
            className="mt-8"
          />
        </div>
        <ul className={stacked ? "mt-8 grid gap-6 sm:grid-cols-3" : "space-y-6"}>
          {education.map((e) => (
            <li key={e._id} className="border-t border-border/70 pt-6">
              <p className="font-serif text-xl leading-tight">{e.credential}</p>
              {e.field && (
                <p className="mt-1 text-sm text-foreground/85">{e.field}</p>
              )}
              <p className="mt-2 text-sm text-muted-foreground">
                {e.institution}
                {e.endDate ? ` · ${formatMonth(e.endDate)}` : ""}
                {e.status === "in-progress" ? " · In progress" : ""}
                {e.status === "planned" ? " · Planned" : ""}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
