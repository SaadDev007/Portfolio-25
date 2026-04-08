export const siteSettingsQuery = `*[_type == "siteSettings"][0]`;

export const heroQuery = `*[_type == "hero"][0]{
  _id,
  name,
  role,
  tagline,
  location,
  availabilityLabel,
  availabilityValue,
  highlightBadge,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  resumeUrl,
  "stats": stats[]
}`;

export const projectsQuery = `*[_type == "project"] | order(orderRank asc){
  _id,
  title,
  shortDescription,
  techStack,
  highlight,
  githubUrl,
  liveUrl,
  videoUrl,
  thumbnail
}`;

export const experienceQuery = `*[_type == "experience"] | order(startDate desc){
  _id,
  company,
  role,
  location,
  startDate,
  endDate,
  isCurrent,
  summary,
  technologies,
  logo
}`;

export const certificationsQuery = `*[_type == "certification"] | order(date desc){
  _id,
  title,
  issuer,
  date,
  credentialId,
  credentialUrl,
  logo
}`;

export const contactQuery = `*[_type == "contactSection"][0]`;
