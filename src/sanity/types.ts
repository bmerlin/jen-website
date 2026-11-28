import type { PortableTextBlock } from "@/components/rich-text";

// Hand-written TS types that mirror the GROQ projections in queries.ts. Keep
// these in sync with both the queries and the Sanity schemas.

export type SiteConfig = {
  name: string;
  browserTitle?: string;
  title: string;
  titleLine2?: string;
  tagline: string;
  pivotStatement?: string;
  description?: string;
  experienceHeading?: string;
  location: string;
  email: string;
  phone?: string;
  linkedin?: string;
  resumeUrl?: string;
  heroButtons?: ButtonConfig[];
  navLinks?: NavLinkConfig[];
  sections?: SectionConfig[];
};

export type SectionKey =
  | "story"
  | "metrics"
  | "experience"
  | "education"
  | "skills"
  | "testimonials"
  | "consulting"
  | "mountain"
  | "contact";

export type NavTarget = SectionKey | "top";

export type ButtonConfig = {
  _key?: string;
  label: string;
  linkType: "section" | "email" | "phone" | "linkedin" | "resume" | "url";
  section?: SectionKey;
  url?: string;
  style?: "primary" | "secondary";
};

export type NavLinkConfig = {
  _key?: string;
  label: string;
  section: NavTarget;
};

export type SectionConfig = {
  _key?: string;
  key: SectionKey;
  hidden?: boolean;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  body?: string;
  // Portable Text blocks; rendered by components/rich-text.tsx.
  richBody?: PortableTextBlock[];
  table?: {
    leftHeader?: string;
    rightHeader?: string;
    rows?: { _key: string; term: string; detail?: string }[];
  };
  buttons?: ButtonConfig[];
};

export type Metric = {
  _id: string;
  value: string;
  label: string;
  context?: string;
};

export type Experience = {
  _id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights: string[] | null;
};

export type Education = {
  _id: string;
  institution: string;
  credential: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  status?: "completed" | "in-progress" | "planned";
};

export type SkillGroup = {
  _id: string;
  category: string;
  items: string[] | null;
};

export type Testimonial = {
  _id: string;
  quote: string;
  attribution: string;
  relationship?: string;
};
