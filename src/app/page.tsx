import { ProseSection } from "@/components/prose-section";
import { ContactSection } from "@/components/sections/contact";
import { EducationSection } from "@/components/sections/education";
import { ExperienceSection } from "@/components/sections/experience";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { MetricsBand } from "@/components/sections/metrics";
import { Nav } from "@/components/sections/nav";
import { SkillsSection } from "@/components/sections/skills";
import { PivotNarrative } from "@/components/sections/story";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { resolveSections, type ResolvedSection } from "@/lib/layout";
import {
  getEducation,
  getExperience,
  getMetrics,
  getSite,
  getSkills,
  getTestimonials,
} from "@/sanity/queries";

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
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Nav site={site} visible={visible} />
      <main id="main">
        <Hero site={site} visible={visible} />
        {sections.map(render)}
      </main>
      <Footer site={site} />
    </div>
  );
}
