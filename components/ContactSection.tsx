import { Mail } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { DecodeText } from "./ui/DecodeText";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

export type ContactData = {
  heading?: string;
  subheading?: string;
  email?: string;
  github?: string;
  linkedin?: string;
};

type Props = {
  contact?: ContactData | null;
};

export function ContactSection({ contact }: Props) {
  const data = contact || {};
  const year = new Date().getFullYear();

  return (
    <SectionWrapper
      id="contact"
      withParticles
      contained={false}
      className="py-16 md:py-24"
    >
      <Container>
        {/* Statement card */}
        <Reveal>
          <div className="relative overflow-hidden rounded-card border border-line bg-surface px-5 py-14 text-center sm:px-10 md:py-20">
            {/* radial green glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,249,6,0.10),transparent_65%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            />

            <div className="relative mx-auto flex max-w-[720px] flex-col items-center">
              <span aria-hidden="true" className="index-label">
                {"// 05. CONTACT"}
              </span>

              <h2 className="mt-4 font-display text-display-mobile text-ink md:text-display">
                <DecodeText text={data.heading || "Get In Touch"} />
              </h2>

              <p className="mx-auto mt-5 max-w-[560px] text-body-md text-ink/75 sm:text-body-lg">
                {data.subheading ||
                  "Have a project in mind or just want to say hello? I'm always open to discussing new ideas and opportunities."}
              </p>

              {/* Contact actions */}
              {(data.email || data.linkedin || data.github) && (
                <div className="mt-10 flex w-full flex-col items-center gap-5">
                  {data.email && (
                    <a
                      href={`mailto:${data.email}`}
                      className="btn-primary max-w-full"
                    >
                      <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span className="truncate">{data.email}</span>
                    </a>
                  )}

                  {(data.linkedin || data.github) && (
                    <div className="flex flex-wrap justify-center gap-3">
                      {data.github && (
                        <a
                          href={data.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-ghost btn-sm"
                        >
                          <GithubIcon className="h-4 w-4" />
                          GitHub
                        </a>
                      )}

                      {data.linkedin && (
                        <a
                          href={data.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-ghost btn-sm"
                        >
                          <LinkedinIcon className="h-4 w-4" />
                          LinkedIn
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Footer strip */}
        <footer className="mt-12 md:mt-16">
          <div aria-hidden="true" className="divider-glow" />
          <p className="pt-8 text-center font-mono text-label-md uppercase leading-6 text-ink-muted">
            © {year} Saad Ilyas — Islamabad, Pakistan<br />
            Powered by Next.js & Sanity.
          </p>
        </footer>
      </Container>
    </SectionWrapper>
  );
}
