export const dynamic = "force-dynamic";
export const revalidate = 0;

import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AboutSection } from "@/components/AboutSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactSection } from "@/components/ContactSection";
import { client } from "@/lib/sanity.client";
import {
  siteSettingsQuery,
  heroQuery,
  projectsQuery,
  experienceQuery,
  certificationsQuery,
  contactQuery,
} from "@/lib/queries";

export default async function HomePage() {
  const [siteSettings, hero, projects, experience, certifications, contact] =
    await Promise.all([
      client.fetch(siteSettingsQuery, {}, { cache: "no-store" }),
      client.fetch(heroQuery, {}, { cache: "no-store" }),
      client.fetch(projectsQuery, {}, { cache: "no-store" }),
      client.fetch(experienceQuery, {}, { cache: "no-store" }),
      client.fetch(certificationsQuery, {}, { cache: "no-store" }),
      client.fetch(contactQuery, {}, { cache: "no-store" }),
    ]);

  return (
    <main className="min-h-screen bg-canvas text-ink">
      <Header
        title={siteSettings?.siteTitle || "SAAD ILYAS"}
        resumeUrl={hero?.resumeUrl}
        github={contact?.github}
        linkedin={contact?.linkedin}
      />

      <HeroSection hero={hero} />
      <ProjectsSection projects={projects} />
      <ExperienceSection experience={experience} />
      <CertificationsSection certifications={certifications} />
      <AboutSection about={siteSettings?.aboutSection} />
      <ContactSection contact={contact} />
    </main>
  );
}