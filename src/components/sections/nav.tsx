import { DEFAULT_NAV } from "@/lib/layout";
import type { SiteConfig } from "@/sanity/types";
export function Nav({ site, visible }: { site: SiteConfig; visible: Set<string> }) {
  const links = (site.navLinks?.length ? site.navLinks : DEFAULT_NAV).filter(
    (l) => l.label && visible.has(l.section),
  );
  return (
    <nav className="sticky top-0 z-10 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-serif text-lg tracking-tight">
          {site.name}
        </a>
        <ul className="hidden gap-7 text-sm text-muted-foreground sm:flex">
          {links.map((l, i) => (
            <li key={l._key ?? i}>
              <a href={`#${l.section}`} className="hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
