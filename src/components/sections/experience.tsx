import { SiteButtons } from "@/components/site-buttons";
import { formatMonth, formatRange } from "@/lib/format";
import { paragraphs } from "@/lib/layout";
import type { Education, Experience } from "@/sanity/types";

import { CONTAINER, EYEBROW, H2, SECTION_PAD } from "./styles";
import type { SectionProps } from "./types";

// Roles on the right; education sits under the heading on the left.
export function ExperienceSection({
  config,
  site,
  visible,
  experience,
  education,
}: SectionProps & { experience: Experience[]; education: Education[] }) {
  return (
    <section id="experience" className="border-t border-border">
      <div className={`${CONTAINER} ${SECTION_PAD} flex flex-wrap gap-x-16 gap-y-8`}>
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5">
          {config.eyebrow && <p className={EYEBROW}>{config.eyebrow}</p>}
          {config.heading && <h2 className={H2}>{config.heading}</h2>}
          {config.subheading && <p className="font-serif text-xl text-ink">{config.subheading}</p>}
          {paragraphs(config.body).map((p) => (
            <p key={p} className="text-[16px] leading-relaxed text-body">
              {p}
            </p>
          ))}
          {education.length > 0 && (
            <div className="flex flex-col gap-3 pt-6 text-[15px]">
              <p className={EYEBROW}>Education</p>
              {education.map((e) => (
                <div key={e._id}>
                  <p className="font-semibold">{e.credential}</p>
                  {e.field && <p className="text-body">{e.field}</p>}
                  <p className="text-muted-foreground">
                    {e.institution}
                    {e.endDate ? ` · ${formatMonth(e.endDate).replace(/^\w+ /, "")}` : ""}
                    {e.status === "in-progress" ? " · In progress" : ""}
                    {e.status === "planned" ? " · Planned" : ""}
                  </p>
                </div>
              ))}
            </div>
          )}
          <SiteButtons buttons={config.buttons} site={site} visible={visible} />
        </div>
        <ol className="flex min-w-0 flex-[2_1_520px] flex-col">
          {experience.map((role, i) => (
            <li
              key={role._id}
              className={`border-t border-border py-5 ${i === experience.length - 1 ? "border-b" : ""}`}
            >
              <p className="font-serif text-[19px] text-ink">{role.company}</p>
              <p className="mt-0.5 font-semibold">{role.role}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {[role.location, formatRange(role.startDate, role.endDate)].filter(Boolean).join(" · ")}
              </p>
              {role.summary && <p className="mt-1.5 text-body">{role.summary}</p>}
              {(role.highlights ?? []).length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-body">
                  {(role.highlights ?? []).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
