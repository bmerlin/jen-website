import { RichText } from "@/components/rich-text";
import { SiteButtons } from "@/components/site-buttons";
import { paragraphs } from "@/lib/layout";

import type { SectionProps } from "./types";

export function ContactSection({ config, site, visible }: SectionProps) {
  return (
    <section id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-5xl">
            {config.heading}
          </h2>
        )}
        <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 opacity-90">
          {paragraphs(config.body).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <RichText value={config.richBody} />
        </div>
        <SiteButtons
          buttons={config.buttons}
          site={site}
          visible={visible}
          onDark
        />
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
              Email
            </dt>
            <dd className="mt-2 text-base">
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
            </dd>
          </div>
          {site.phone && (
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
                Phone
              </dt>
              <dd className="mt-2 text-base">
                <a
                  href={`tel:${site.phone.replace(/[^\d]/g, "")}`}
                  className="hover:underline"
                >
                  {site.phone}
                </a>
              </dd>
            </div>
          )}
          {site.linkedin && (
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
                LinkedIn
              </dt>
              <dd className="mt-2 text-base">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {prettifyLinkedinUrl(site.linkedin)}
                </a>
              </dd>
            </div>
          )}
        </dl>
        <p className="mt-12 text-sm opacity-70">Based in {site.location}.</p>
      </div>
    </section>
  );
}

function prettifyLinkedinUrl(url: string) {
  return url
    .replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, "")
    .replace(/\/$/, "");
}
