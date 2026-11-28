import type { SiteConfig } from "@/sanity/types";

export function Footer({ site }: { site: SiteConfig }) {
  return (
    <footer className="border-t border-border/60 bg-background py-8 text-center text-xs text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {site.name}. {site.location}.
      </p>
    </footer>
  );
}
