import Image from "next/image";

import { ProseSection } from "@/components/prose-section";
import { RichText } from "@/components/rich-text";
import { SiteButtons } from "@/components/site-buttons";
import {
  DEFAULT_HERO_BUTTONS,
  DEFAULT_NAV,
  paragraphs,
  resolveSections,
  type ResolvedSection,
} from "@/lib/layout";
import {
  getEducation,
  getExperience,
  getMetrics,
  getSite,
  getSkills,
  getTestimonials,
} from "@/sanity/queries";
import type {
  Education,
  Experience,
  Metric,
  SiteConfig,
  SkillGroup,
  Testimonial,
} from "@/sanity/types";

const formatRange = (start?: string, end?: string) => {
  const startLabel = start ? formatMonth(start) : "";
  const endLabel = end ? formatMonth(end) : "Present";
  return startLabel ? `${startLabel} – ${endLabel}` : endLabel;
};

function formatMonth(value: string) {
  // Accepts "YYYY", "YYYY-MM", or "YYYY-MM-DD".
  const parts = value.split("-");
  if (parts.length === 1) return parts[0];
  const [year, month] = parts;
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleString("en-US", { month: "short", year: "numeric" });
}

export default async function Home() {
  const [site, metrics, experience, education, skills, testimonials] =
    await Promise.all([
      getSite(),
      getMetrics(),
      getExperience(),
      getEducation(),
      getSkills(),
      getTestimonials(),
    ]);

  // Testimonials only render when there's at least one to show.
  const sections = resolveSections(site).filter(
    (sec) => sec.key !== "testimonials" || testimonials.length > 0,
  );
  const visible = new Set<string>(["top", ...sections.map((sec) => sec.key)]);
  const ctx = { site, visible };

  const render = (sec: ResolvedSection) => {
    switch (sec.key) {
      case "story":
        return <PivotNarrative key={sec.key} config={sec} {...ctx} />;
      case "metrics":
        return (
          <MetricsBand key={sec.key} config={sec} metrics={metrics} {...ctx} />
        );
      case "experience":
        return (
          <ExperienceSection
            key={sec.key}
            config={sec}
            experience={experience}
            {...ctx}
          />
        );
      case "education":
        return (
          <EducationSection
            key={sec.key}
            config={sec}
            education={education}
            {...ctx}
          />
        );
      case "skills":
        return (
          <SkillsSection key={sec.key} config={sec} skills={skills} {...ctx} />
        );
      case "testimonials":
        return (
          <TestimonialsSection
            key={sec.key}
            config={sec}
            testimonials={testimonials}
            {...ctx}
          />
        );
      case "consulting":
        return <ProseSection key={sec.key} config={sec} {...ctx} tinted />;
      case "mountain":
        return <ProseSection key={sec.key} config={sec} {...ctx} />;
      case "contact":
        return <ContactSection key={sec.key} config={sec} {...ctx} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav site={site} visible={visible} />
      <Hero site={site} visible={visible} />
      {sections.map(render)}
      <Footer site={site} />
    </div>
  );
}

type SectionProps = {
  config: ResolvedSection;
  site: SiteConfig;
  visible: Set<string>;
};

function Nav({ site, visible }: { site: SiteConfig; visible: Set<string> }) {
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

function Hero({ site, visible }: { site: SiteConfig; visible: Set<string> }) {
  return (
    <section id="top" className="border-b border-border/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {site.title}
          </p>
          {site.titleLine2 && (
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-primary/80">
              {site.titleLine2}
            </p>
          )}
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            {site.name}
          </h1>
          {/* A one-line tagline shows large; a full paragraph steps down a size. */}
          <p
            className={`mt-8 max-w-xl font-serif leading-snug text-foreground/90 ${
              site.tagline.length > 160
                ? "text-xl sm:text-2xl"
                : "text-2xl sm:text-3xl"
            }`}
          >
            {site.tagline}
          </p>
          <SiteButtons
            buttons={
              site.heroButtons?.length ? site.heroButtons : DEFAULT_HERO_BUTTONS
            }
            site={site}
            visible={visible}
          />
        </div>
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-foreground/5 lg:aspect-auto lg:min-h-[560px]">
          <Image
            src="/portrait-jen.jpg"
            alt={`${site.name}, ${site.title}`}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}

function PivotNarrative({ config, site, visible }: SectionProps) {
  return (
    <section id="story" className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 sm:grid-cols-[1fr_2fr] sm:py-28">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {config.eyebrow}
          </p>
          {config.heading && (
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              {config.heading}
            </h2>
          )}
        </div>
        <div className="space-y-6 text-base leading-7 text-foreground/85">
          {site.pivotStatement && (
            <p className="font-serif text-2xl italic leading-snug text-foreground">
              &ldquo;{site.pivotStatement}&rdquo;
            </p>
          )}
          {paragraphs(config.body).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <RichText value={config.richBody} />
          <SiteButtons
            buttons={config.buttons}
            site={site}
            visible={visible}
            className="pt-2"
          />
        </div>
      </div>
    </section>
  );
}

function MetricsBand({
  config,
  site,
  visible,
  metrics,
}: SectionProps & { metrics: Metric[] }) {
  return (
    <section id="metrics" className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((m) => (
            <div key={m._id} className="bg-card p-6">
              <p className="font-serif text-5xl leading-none tracking-tight text-primary">
                {m.value}
              </p>
              <p className="mt-3 text-sm font-medium">{m.label}</p>
              {m.context && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {m.context}
                </p>
              )}
            </div>
          ))}
        </div>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}

function ExperienceSection({
  config,
  site,
  visible,
  experience,
}: SectionProps & { experience: Experience[] }) {
  return (
    <section
      id="experience"
      className="border-b border-border/60 bg-secondary/40"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <ol className="mt-12 space-y-10">
          {experience.map((role) => (
            <li
              key={role._id}
              className="grid gap-6 border-t border-border/70 pt-8 sm:grid-cols-[1fr_2fr]"
            >
              <div>
                <p className="font-serif text-xl leading-tight">
                  {role.company}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {role.location}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {formatRange(role.startDate, role.endDate)}
                </p>
              </div>
              <div>
                <p className="text-base font-medium">{role.role}</p>
                {role.summary && (
                  <p className="mt-3 text-sm leading-7 text-foreground/85">
                    {role.summary}
                  </p>
                )}
                <ul className="mt-4 space-y-2 text-sm leading-6 text-foreground/85">
                  {(role.highlights ?? []).map((h) => (
                    <li key={h} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-2 inline-block size-1 shrink-0 rounded-full bg-primary"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}

function EducationSection({
  config,
  site,
  visible,
  education,
}: SectionProps & { education: Education[] }) {
  return (
    <section id="education" className="border-b border-border/60">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 sm:grid-cols-[1fr_2fr] sm:py-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {config.eyebrow}
          </p>
          {config.heading && (
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              {config.heading}
            </h2>
          )}
          <SiteButtons
            buttons={config.buttons}
            site={site}
            visible={visible}
            className="mt-8"
          />
        </div>
        <ul className="space-y-6">
          {education.map((e) => (
            <li key={e._id} className="border-t border-border/70 pt-6">
              <p className="font-serif text-xl leading-tight">{e.credential}</p>
              {e.field && (
                <p className="mt-1 text-sm text-foreground/85">{e.field}</p>
              )}
              <p className="mt-2 text-sm text-muted-foreground">
                {e.institution}
                {e.endDate ? ` · ${formatMonth(e.endDate)}` : ""}
                {e.status === "in-progress" ? " · In progress" : ""}
                {e.status === "planned" ? " · Planned" : ""}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SkillsSection({
  config,
  site,
  visible,
  skills,
}: SectionProps & { skills: SkillGroup[] }) {
  return (
    <section id="skills" className="border-b border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group._id}>
              <p className="font-serif text-xl">{group.category}</p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-foreground/85">
                {(group.items ?? []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}

function TestimonialsSection({
  config,
  site,
  visible,
  testimonials,
}: SectionProps & { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" className="border-b border-border/60">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {config.eyebrow}
        </p>
        {config.heading && (
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
            {config.heading}
          </h2>
        )}
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t._id}
              className="rounded-lg border border-border bg-card p-6"
            >
              <blockquote className="font-serif text-lg italic leading-snug">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {t.attribution}
                {t.relationship ? ` · ${t.relationship}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
        <SiteButtons buttons={config.buttons} site={site} visible={visible} />
      </div>
    </section>
  );
}

function ContactSection({ config, site, visible }: SectionProps) {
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

function Footer({ site }: { site: SiteConfig }) {
  return (
    <footer className="border-t border-border/60 bg-background py-8 text-center text-xs text-muted-foreground">
      <p>
        © {new Date().getFullYear()} {site.name}. {site.location}.
      </p>
    </footer>
  );
}
