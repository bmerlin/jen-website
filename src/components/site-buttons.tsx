import { buttonHref, isExternal } from "@/lib/layout";
import type { ButtonConfig, SiteConfig } from "@/sanity/types";

// Outline buttons only: Jen asked for no color-filled boxes or buttons, and for every
// button to have the same bold outline (primary and secondary look identical).
const BASE =
  "inline-flex min-h-12 items-center rounded-[2px] border px-6 text-[15px] transition-colors";

const STYLES = {
  light: {
    primary: "border-primary font-semibold text-primary hover:bg-primary/5",
    secondary: "border-primary font-semibold text-primary hover:bg-primary/5",
  },
  // On the soft-black project banner and page.
  dark: {
    primary: "border-gold font-semibold text-gold hover:bg-gold/10",
    secondary: "border-gold font-semibold text-gold hover:bg-gold/10",
  },
};

export function buttonClass(style: ButtonConfig["style"], onDark = false) {
  const palette = onDark ? STYLES.dark : STYLES.light;
  return `${BASE} ${palette[style === "secondary" ? "secondary" : "primary"]}`;
}

export function SiteButtons({
  buttons,
  site,
  visible,
  onDark = false,
  className = "mt-8",
}: {
  buttons?: ButtonConfig[];
  site: SiteConfig;
  visible: Set<string>;
  onDark?: boolean;
  className?: string;
}) {
  const links = (buttons ?? [])
    .map((b) => ({ b, href: buttonHref(b, site, visible) }))
    .filter((x): x is { b: ButtonConfig; href: string } => Boolean(x.href && x.b.label));
  if (!links.length) return null;

  return (
    <div className={`${className} flex flex-wrap gap-3`}>
      {links.map(({ b, href }, i) => (
        <a
          key={b._key ?? i}
          href={href}
          {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={buttonClass(b.style, onDark)}
        >
          {b.label}
        </a>
      ))}
    </div>
  );
}
