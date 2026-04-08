import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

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

  return (
    <SectionWrapper
      id="about"
      withParticles
      contained={false}
      className="py-8 md:py-16"
    >
      <Container>
        <div className="mx-auto max-w-[760px]">
          <Reveal>
            <h2 className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] pb-5 md:pb-6 pt-2 text-center">
              {heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-col gap-5">
              {/* body text */}
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                {body}
              </p>

              {/* Option 4 only: green left border + dot bullets */}
              <ul className="border-l-2 border-primary/60 pl-5 sm:pl-6 flex flex-col gap-3">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="text-white/75 text-sm sm:text-base leading-relaxed flex items-start gap-2"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/70 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </SectionWrapper>
  );
}