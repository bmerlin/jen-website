import { RichText } from "@/components/rich-text";
import { SiteButtons } from "@/components/site-buttons";
import { paragraphs, type ResolvedSection } from "@/lib/layout";
import type { SiteConfig } from "@/sanity/types";

// A general-purpose section: label, heading, subheading, paragraphs, rich
// text, an optional two-column table, and buttons. Used for Consulting and
// On The Mountain Resilience Project.
export function ProseSection({
  config,
  site,
  visible,
  tinted = false,
}: {
  config: ResolvedSection;
  site: SiteConfig;
  visible: Set<string>;
  tinted?: boolean;
}) {
  const { table } = config;
  return (
    <section
      id={config.key}
      className={`border-b border-border/60 ${tinted ? "bg-secondary/40" : ""}`}
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        {config.eyebrow && (
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {config.eyebrow}
          </p>
        )}
        {config.heading && (
          <h2 className="mt-4 max-w-3xl font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        {config.subheading && (
          <p className="mt-4 max-w-3xl font-serif text-xl italic leading-snug text-foreground/80">
            {config.subheading}
          </p>
        )}
        <div className="mt-8 max-w-3xl space-y-5 text-base leading-7 text-foreground/85">
          {paragraphs(config.body).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <RichText value={config.richBody} />
        </div>
        {table?.rows?.length ? (
          <div className="mt-12 overflow-hidden rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              {(table.leftHeader || table.rightHeader) && (
                <thead className="bg-muted/60 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-normal sm:w-1/3">{table.leftHeader}</th>
                    <th className="hidden px-5 py-3 font-normal sm:table-cell">{table.rightHeader}</th>
                  </tr>
                </thead>
              )}
              <tbody className="divide-y divide-border bg-card">
                {table.rows.map((r) => (
                  <tr key={r._key} className="flex flex-col sm:table-row">
                    <td className="px-5 pt-5 font-serif text-lg leading-snug sm:py-5 sm:align-top">
                      {r.term}
                    </td>
                    <td className="px-5 pb-5 pt-2 leading-6 text-foreground/85 sm:py-5 sm:align-top">
                      {r.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}
