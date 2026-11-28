import { RichText } from "@/components/rich-text";
import { SiteButtons } from "@/components/site-buttons";
import { paragraphs } from "@/lib/layout";

import { CONTAINER, EYEBROW, H2, SECTION_PAD } from "./styles";
import type { SectionProps } from "./types";

export function PivotNarrative({ config, site, visible }: SectionProps) {
  return (
    <section id="story" className="border-t border-border">
      <div className={`${CONTAINER} ${SECTION_PAD} flex flex-wrap gap-x-16 gap-y-10`}>
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
          {config.eyebrow && <p className={EYEBROW}>{config.eyebrow}</p>}
          {config.heading && <h2 className={H2}>{config.heading}</h2>}
        </div>
        <div className="flex min-w-0 max-w-[640px] flex-[2_1_480px] flex-col gap-[18px] text-[17px] leading-relaxed">
          {site.pivotStatement && (
            <p className="font-serif text-2xl leading-snug text-ink">&ldquo;{site.pivotStatement}&rdquo;</p>
          )}
          {paragraphs(config.body).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <RichText value={config.richBody} />
          {config.footnote && (
            <p className="border-t border-border pt-3.5 text-[15px] text-muted-foreground">
              <Footnote text={config.footnote} url={config.footnoteUrl} linkText={config.footnoteLinkText} />
            </p>
          )}
          <SiteButtons buttons={config.buttons} site={site} visible={visible} className="pt-2" />
        </div>
      </div>
    </section>
  );
}

// Links the chosen words in the note (or the whole note) when a link is set.
function Footnote({ text, url, linkText }: { text: string; url?: string; linkText?: string }) {
  if (!url) return text;
  const link = (words: string) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-ink">
      {words}
    </a>
  );
  const i = linkText ? text.indexOf(linkText) : -1;
  if (!linkText || i < 0) return link(text);
  return (
    <>
      {text.slice(0, i)}
      {link(linkText)}
      {text.slice(i + linkText.length)}
    </>
  );
}
