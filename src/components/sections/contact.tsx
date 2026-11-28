import type { SiteConfig } from "@/sanity/types";

import { CONTAINER } from "./styles";
import type { SectionProps } from "./types";

// The closing strip: name, location, email, LinkedIn. Doubles as the footer.
export function ContactStrip({ site, id }: { site: SiteConfig; id?: string }) {
  return (
    <footer id={id} className="border-t border-gold/20 bg-night text-gold-muted">
      <div className={`${CONTAINER} flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-9 text-[15px]`}>
        <span className="font-serif tracking-[0.12em] text-gold">{site.name}</span>
        {site.location && <span>{site.location}</span>}
        <a href={`mailto:${site.email}`} className="hover:text-gold">
          {site.email}
        </a>
        {site.linkedin && (
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
            LinkedIn
          </a>
        )}
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}

export function ContactSection({ site }: SectionProps) {
  return <ContactStrip site={site} id="contact" />;
}
