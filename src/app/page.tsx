import { ConsultingSection } from "@/components/sections/consulting";
import { ContactSection, ContactStrip } from "@/components/sections/contact";
import { EducationSection } from "@/components/sections/education";
import { ExperienceSection } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { MetricsBand } from "@/components/sections/metrics";
import { PartnersSection } from "@/components/sections/partners";
import { MountainBanner } from "@/components/sections/mountain-banner";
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
  const [site, metrics, experience, education, skills, testimonials] = await Promise.all([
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
  // Education shows under the Experience heading unless it's its own section.
  const educationInExperience = visible.has("education") ? [] : education;

  const render = (sec: ResolvedSection) => {
    switch (sec.key) {
      case "story":
        return <PivotNarrative key={sec.key} config={sec} {...ctx} />;
      case "metrics":
        return <MetricsBand key={sec.key} config={sec} metrics={metrics} {...ctx} />;
      case "experience":
        return (
          <ExperienceSection
            key={sec.key}
            config={sec}
            experience={experience}
            education={educationInExperience}
            {...ctx}
          />
        );
      case "education":
        return <EducationSection key={sec.key} config={sec} education={education} {...ctx} />;
      case "skills":
        return <SkillsSection key={sec.key} config={sec} skills={skills} {...ctx} />;
      case "testimonials":
        return <TestimonialsSection key={sec.key} config={sec} testimonials={testimonials} {...ctx} />;
      case "partners":
        return <PartnersSection key={sec.key} config={sec} {...ctx} />;
      case "consulting":
        return <ConsultingSection key={sec.key} config={sec} {...ctx} />;
      case "mountain":
        return <MountainBanner key={sec.key} config={sec} {...ctx} />;
      case "contact":
        return <ContactSection key={sec.key} config={sec} {...ctx} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:border focus:border-primary focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-primary"
      >
        Skip to content
      </a>
      <Nav site={site} visible={visible} />
      <main id="main">
        <Hero site={site} visible={visible} />
        {sections.map(render)}
      </main>
      {/* The Contact section is the footer; keep a footer if it's hidden. */}
      {!visible.has("contact") && <ContactStrip site={site} />}
    </div>
  );
}
