import { buttonHref, isExternal } from "@/lib/layout";
import type { ButtonConfig, SectionKey, SiteConfig } from "@/sanity/types";

const BASE =
  "inline-flex h-11 items-center rounded-md px-6 text-sm font-medium transition-colors";

const STYLES = {
  // `onDark` is for the Contact band, which sits on the primary colour.
  light: {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "border border-border bg-background hover:bg-muted",
  },
  dark: {
    primary: "bg-primary-foreground text-primary hover:bg-primary-foreground/90",
    secondary: "border border-primary-foreground/40 hover:bg-primary-foreground/10",
  },
};

export function SiteButtons({
  buttons,
  site,
  visible,
  onDark = false,
  className = "mt-10",
}: {
  buttons?: ButtonConfig[];
  site: SiteConfig;
  visible: Set<SectionKey>;
  onDark?: boolean;
  className?: string;
}) {
  const links = (buttons ?? [])
    .map((b) => ({ b, href: buttonHref(b, site, visible) }))
    .filter((x): x is { b: ButtonConfig; href: string } => Boolean(x.href && x.b.label));
  if (!links.length) return null;

  const palette = onDark ? STYLES.dark : STYLES.light;
  return (
    <div className={`${className} flex flex-wrap gap-3`}>
      {links.map(({ b, href }, i) => (
        <a
          key={b._key ?? i}
          href={href}
          {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={`${BASE} ${palette[b.style === "secondary" ? "secondary" : "primary"]}`}
        >
          {b.label}
        </a>
      ))}
    </div>
  );
}
