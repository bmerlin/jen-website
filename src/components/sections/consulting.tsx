import { InquiryForm } from "@/components/inquiry-form";
import { buttonClass, SiteButtons } from "@/components/site-buttons";
import { INQUIRY_ID, paragraphs } from "@/lib/layout";

import { CONTAINER, EYEBROW, H2, SECTION_PAD } from "./styles";
import type { SectionProps } from "./types";

export function ConsultingSection({ config, site, visible }: SectionProps) {
  const rows = config.table?.rows ?? [];
  return (
    <section id="consulting" className="border-t border-border">
      <div className={`${CONTAINER} ${SECTION_PAD} flex flex-col gap-9`}>
        <div className="flex max-w-[760px] flex-col gap-3.5">
          {config.eyebrow && <p className={EYEBROW}>{config.eyebrow}</p>}
          {config.heading && <h2 className={H2}>{config.heading}</h2>}
          {config.subheading && <p className="font-serif text-xl text-ink">{config.subheading}</p>}
          {paragraphs(config.body).map((p) => (
            <p key={p} className="text-[17px] leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        {/* White service boxes */}
        {rows.length > 0 && (
          <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
            {rows.map((r) => (
              <div key={r._key} className="flex flex-col gap-1.5 rounded-[2px] border border-border bg-card p-6">
                <h3 className="font-serif text-lg text-ink">{r.term}</h3>
                {r.detail && <p className="text-[15px] text-body">{r.detail}</p>}
              </div>
            ))}
          </div>
        )}

        <SiteButtons buttons={config.buttons} site={site} visible={visible} className="" />

        {/* Inquiry: a white box, no color fill */}
        <div id={INQUIRY_ID} className="flex scroll-mt-24 flex-wrap gap-x-14 gap-y-8 rounded-[2px] border border-border bg-card p-6 sm:p-10">
          <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-3.5">
            <span aria-hidden className="h-px w-12 bg-accent" />
            <h3 className="font-serif text-[26px] font-medium text-ink">{site.inquiryHeading || "Start a conversation"}</h3>
            {site.inquiryText && <p className="text-body">{site.inquiryText}</p>}
            {site.bookingUrl && (
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={`${buttonClass("secondary")} self-start`}>
                Or book a call
              </a>
            )}
            <a href={`mailto:${site.email}`} className="text-[15px] text-muted-foreground hover:text-ink">
              {site.email}
            </a>
          </div>
          <InquiryForm email={site.email} needs={site.inquiryNeeds ?? []} endpoint={site.formEndpoint} />
        </div>
      </div>
    </section>
  );
}
