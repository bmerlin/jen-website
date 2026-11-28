import { MobileMenu } from "@/components/mobile-menu";
import { DEFAULT_NAV } from "@/lib/layout";
import type { SiteConfig } from "@/sanity/types";

export function Nav({ site, visible }: { site: SiteConfig; visible: Set<string> }) {
  const links = (site.navLinks?.length ? site.navLinks : DEFAULT_NAV)
    .filter((l) => l.label && visible.has(l.section))
    .map((l, i) => ({ key: l._key ?? String(i), href: `#${l.section}`, label: l.label }));
  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-20 border-b border-border/60 bg-background/85 backdrop-blur"
    >
      <div className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-serif text-lg tracking-tight">
          {site.name}
        </a>
        {/* Six links don't fit beside the name until desktop width. */}
        <ul className="hidden gap-7 text-sm text-muted-foreground lg:flex">
          {links.map((l) => (
            <li key={l.key}>
              <a href={l.href} className="hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <MobileMenu links={links} />
      </div>
    </nav>
  );
}
