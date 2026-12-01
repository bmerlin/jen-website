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
  navButton?: ButtonConfig;
  navLinks?: NavLinkConfig[];
  inquiryHeading?: string;
  inquiryText?: string;
  inquiryNeeds?: string[];
  bookingUrl?: string;
  formEndpoint?: string;
  sections?: SectionConfig[];
};

export type SectionKey =
  | "story"
  | "metrics"
  | "experience"
  | "education"
  | "skills"
  | "testimonials"
  | "partners"
  | "consulting"
  | "mountain"
  | "contact";

export const MOUNTAIN_PAGE = "page:on-the-mountain";
export const MOUNTAIN_PATH = "/on-the-mountain";
export type NavTarget = SectionKey | "top" | typeof MOUNTAIN_PAGE;

export type ButtonConfig = {
  _key?: string;
  label: string;
  linkType: "section" | "inquiry" | "booking" | "mountainPage" | "email" | "phone" | "linkedin" | "resume" | "url";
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
  items?: string[];
  // Portable Text blocks; rendered by components/rich-text.tsx.
  richBody?: PortableTextBlock[];
  table?: {
    leftHeader?: string;
    rightHeader?: string;
    rows?: { _key: string; term: string; detail?: string }[];
  };
  footnote?: string;
  footnoteUrl?: string;
  footnoteLinkText?: string;
  buttons?: ButtonConfig[];
};

export type MountainPage = {
  browserTitle?: string;
  tagline?: string;
  location?: string;
  status?: string;
  storyEyebrow?: string;
  storyQuote?: string;
  storyBody?: string;
  researchEyebrow?: string;
  researchStats?: { _key: string; value: string; text?: string; url?: string; linkLabel?: string }[];
  researchBody?: string;
  buildEyebrow?: string;
  buildHeading?: string;
  buildItems?: { _key: string; title: string; body?: string }[];
  joinHeading?: string;
  joinBody?: string;
  joinOptions?: string[];
  joinButton?: string;
  privacyNote?: string;
  crisisNote?: string;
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
