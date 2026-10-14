import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { TerminalLine, TerminalWindow } from "./ui/TerminalWindow";

export type AboutData = {
  heading?: string;
  body?: string;
  bullets?: string[];
};

type AboutProps = {
  about?: AboutData | null;
};

export function AboutSection({ about }: AboutProps) {
  const heading = about?.heading || "About Me";
  const body =
    about?.body ||
    "I am a full-stack engineer who enjoys turning ideas into production-ready products. I work across the stack with a focus on developer experience, performance, and clean architecture.";
  const bullets = about?.bullets?.length
    ? about.bullets
    : [
        "Full-stack JavaScript / TypeScript",
        "React, Next.js, Node.js, REST and GraphQL APIs",
        "Testing, CI/CD, and cloud-native deployments",
      ];

  // Blank lines in the Sanity text field separate paragraphs
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <SectionWrapper
      id="about"
      withParticles
      contained={false}
      className="py-16 md:py-24"
    >
      <Container>
        <SectionHeader index="04" label="ABOUT" title={heading} className="mb-10 md:mb-14" />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="flex flex-col gap-5">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-body-lg text-ink/90"
                      : "text-body-md text-ink/75 sm:text-[16px] sm:leading-[26px]"
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="min-w-0 lg:col-span-5">
            <TerminalWindow title="~/skills">
              <div className="flex items-center gap-2 font-mono text-label-lg text-primary">
                <span aria-hidden="true" className="text-ink-muted">$</span>
                <span aria-hidden="true">cat skills.txt</span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {bullets.map((b, i) => (
                  <li key={b}>
                    <TerminalLine n={i + 1}>
                      <span className="text-ink/90">{b}</span>
                    </TerminalLine>
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="mt-4 flex items-center gap-2 font-mono text-label-lg text-primary">
                <span className="text-ink-muted">$</span>
                <span className="caret-blink inline-block h-4 w-2 bg-primary" />
              </div>
            </TerminalWindow>
          </Reveal>
        </div>
      </Container>
    </SectionWrapper>
  );
}
