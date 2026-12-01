import { MobileMenu } from "@/components/mobile-menu";
import { buttonClass } from "@/components/site-buttons";
import { buttonHref, DEFAULT_NAV, isExternal, navHref, navTargetVisible } from "@/lib/layout";
import type { SiteConfig } from "@/sanity/types";

import { CONTAINER } from "./styles";

export function Nav({ site, visible }: { site: SiteConfig; visible: Set<string> }) {
  const links = (site.navLinks?.length ? site.navLinks : DEFAULT_NAV)
    .filter((l) => l.label && navTargetVisible(l.section, visible))
    .map((l, i) => ({ key: l._key ?? String(i), href: navHref(l.section), label: l.label }));
  const cta = site.navButton?.label ? site.navButton : undefined;
  const ctaHref = cta ? buttonHref(cta, site, visible) : null;

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur"
    >
      <div className={`${CONTAINER} relative flex items-center justify-between gap-6 py-4`}>
        <a href="#top" className="font-serif text-[17px] tracking-[0.12em] text-ink">
          {site.name}
        </a>
        <div className="hidden items-center gap-7 text-[15px] text-body lg:flex">
          <ul className="flex items-center gap-7">
            {links.map((l) => (
              <li key={l.key}>
                <a href={l.href} className="hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {cta && ctaHref && (
            <a
              href={ctaHref}
              {...(isExternal(ctaHref) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`${buttonClass("primary")} min-h-11 px-[18px]`}>
              {cta.label}
            </a>
          )}
        </div>
        <MobileMenu
          links={cta && ctaHref ? [...links, { key: "cta", href: ctaHref, label: cta.label }] : links}
        />
      </div>
    </nav>
  );
}
