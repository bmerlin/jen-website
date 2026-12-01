import { groq } from "next-sanity";

import { sanityClient } from "./client";
import type {
  Education,
  Experience,
  Metric,
  MountainPage,
  SiteConfig,
  SkillGroup,
  Testimonial,
} from "./types";

const SITE_QUERY = groq`*[_type == "site"][0]{
  name, browserTitle, title, titleLine2, tagline, pivotStatement, description, experienceHeading, location,
  email, phone, linkedin, resumeUrl,
  inquiryHeading, inquiryText, inquiryNeeds, bookingUrl, formEndpoint,
  heroButtons[]{_key, label, linkType, section, url, style},
  navButton{label, linkType, section, url, style},
  navLinks[]{_key, label, section},
  sections[]{_key, key, hidden, eyebrow, heading, subheading, body, richBody, items, table, footnote, footnoteUrl, footnoteLinkText,
    buttons[]{_key, label, linkType, section, url, style}}
}`;

const METRICS_QUERY = groq`*[_type == "metric"] | order(order asc, _createdAt asc){
  _id, value, label, context
}`;

const EXPERIENCE_QUERY = groq`*[_type == "experience"] | order(startDate desc){
  _id, company, role, location, startDate, endDate, summary, highlights
}`;

const EDUCATION_QUERY = groq`*[_type == "education"] | order(coalesce(endDate, "0000") desc){
  _id, institution, credential, field, startDate, endDate, status
}`;

const SKILLS_QUERY = groq`*[_type == "skillGroup"] | order(order asc, _createdAt asc){
  _id, category, items
}`;

const TESTIMONIALS_QUERY = groq`*[_type == "testimonial"] | order(order asc, _createdAt asc){
  _id, quote, attribution, relationship
}`;

export const getSite = () => sanityClient.fetch<SiteConfig>(SITE_QUERY);
export const getMetrics = () => sanityClient.fetch<Metric[]>(METRICS_QUERY);
export const getExperience = () => sanityClient.fetch<Experience[]>(EXPERIENCE_QUERY);
export const getEducation = () => sanityClient.fetch<Education[]>(EDUCATION_QUERY);
export const getSkills = () => sanityClient.fetch<SkillGroup[]>(SKILLS_QUERY);
export const getTestimonials = () => sanityClient.fetch<Testimonial[]>(TESTIMONIALS_QUERY);

const MOUNTAIN_QUERY = groq`*[_id == "mountainPage"][0]{
  browserTitle, tagline, location, status, storyEyebrow, storyQuote, storyBody,
  researchEyebrow, researchStats[]{_key, value, text, url, linkLabel}, researchBody,
  buildEyebrow, buildHeading, buildItems[]{_key, title, body},
  joinHeading, joinBody, joinOptions, joinButton, privacyNote, crisisNote
}`;

// Null until the page document exists; the page renders empty-but-valid then.
export const getMountainPage = () => sanityClient.fetch<MountainPage | null>(MOUNTAIN_QUERY);
