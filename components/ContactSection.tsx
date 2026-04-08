import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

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
      className="py-8 md:py-16"
    >
      <Container>
        {/* Main content */}
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <h2 className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] pb-3 md:pb-4 pt-2">
              {data.heading || "Get In Touch"}
            </h2>

            <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mx-auto max-w-[520px]">
              {data.subheading ||
                "Have a project in mind or just want to say hello? I'm always open to discussing new ideas and opportunities."}
            </p>
          </Reveal>

          {/* Contact actions */}
          <Reveal delay={0.08}>
            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
              {data.email && (
                <a
                  href={`mailto:${data.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-black shadow-soft hover:bg-white transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.99]"
                >
                  <span className="material-symbols-outlined text-sm">mail</span>
                  <span className="truncate max-w-[200px]">{data.email}</span>
                </a>
              )}

              {data.github && (
                <a
                  href={data.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-primary hover:bg-primary/10 transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.99]"
                >
                  <span className="material-symbols-outlined text-sm">code</span>
                  GitHub
                </a>
              )}

              {data.linkedin && (
                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-primary hover:bg-primary/10 transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.99]"
                >
                  <span className="material-symbols-outlined text-sm">business_center</span>
                  LinkedIn
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* Footer strip */}
        <Reveal delay={0.12}>
          <div className="mt-10 sm:mt-14 border-t border-primary/25 pt-8 sm:pt-10">
            <p className="text-center text-xs text-white/60">
              © {year} Saad Ilyas — Islamabad, Pakistan<br />
              Powered by Next.js & Sanity.
            </p>
          </div>
        </Reveal>
      </Container>
    </SectionWrapper>
  );
}