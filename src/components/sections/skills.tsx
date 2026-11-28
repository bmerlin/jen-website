import { SiteButtons } from "@/components/site-buttons";
import type { SkillGroup } from "@/sanity/types";

import type { SectionProps } from "./types";

export function SkillsSection({
  config,
  site,
  visible,
  skills,
}: SectionProps & { skills: SkillGroup[] }) {
  return (
    <section id="skills" className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group._id}>
              <p className="font-serif text-xl">{group.category}</p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-foreground/85">
                {(group.items ?? []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}
