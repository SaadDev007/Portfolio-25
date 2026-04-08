import Link from "next/link";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Typewriter } from "./Typewriter";

type Stat = {
  label: string;
  value: string;
};

export type HeroData = {
  name?: string;
  role?: string;
  tagline?: string;
  location?: string;
  availabilityLabel?: string;
  availabilityValue?: string;
  highlightBadge?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  resumeUrl?: string;
  stats?: Stat[];
};

type HeroProps = {
  hero?: HeroData | null;
};

const defaultStats: Stat[] = [
  { label: "Years Exp.", value: "5+" },
  { label: "Projects", value: "20+" },
  { label: "Stack", value: "TS / React" },
];

export function HeroSection({ hero }: HeroProps) {
  const data = hero || {};
  const stats = hero?.stats?.length ? hero.stats : defaultStats;

  return (
    <SectionWrapper
      id="home"
      withParticles
      contained={false}
      className="py-6 md:py-16"
    >
      <Container>
        <div className="flex min-h-[70vh] md:min-h-[60vh] w-full flex-col gap-5 md:gap-6 rounded-2xl border border-primary/20 bg-gradient-to-br from-black via-zinc-900 to-emerald-900/60 p-5 sm:p-8 md:p-10 shadow-soft">

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-2 md:gap-3">
              <span className="inline-flex items-center w-fit gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs sm:text-sm font-semibold text-primary border border-primary/40">
                <span className="material-symbols-outlined text-xs sm:text-sm">bolt</span>
                {data.highlightBadge || "Full-Stack Engineer · TypeScript · Next.js"}
              </span>

              <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-[-0.015em]">
                <Typewriter text={data.name || "Your Name"} cursor={false} />
              </h1>

              <p className="text-primary text-lg sm:text-xl md:text-2xl font-semibold">
                {data.role || "Full-Stack Software Engineer"}
              </p>

              <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
                {data.description ||
                  "I design and build performant web applications with delightful user experiences, clean APIs, and scalable cloud-native architectures."}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4">
              <div className="flex items-center gap-2 text-sm sm:text-base text-white/80">
                <span className="material-symbols-outlined text-primary text-base">
                  location_on
                </span>
                <span>{data.location || "Remote · Open to opportunities"}</span>
              </div>

              <div className="flex items-center gap-2 text-sm sm:text-base text-emerald-400">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span>
                  {data.availabilityLabel || "Available for"}
                  {": "}
                  {data.availabilityValue || "Full-time · Contract · Remote"}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-wrap gap-3">
              <Link
                href={data.primaryCtaHref || "#projects"}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 sm:px-5 py-2 text-sm sm:text-base font-semibold text-black shadow-soft hover:bg-white transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.99]"
              >
                {data.primaryCtaLabel || "View Projects"}
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>

              <Link
                href={data.resumeUrl || data.secondaryCtaHref || "#experience"}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 sm:px-5 py-2 text-sm sm:text-base font-semibold text-primary hover:bg-primary/10 transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.99]"
              >
                {data.secondaryCtaLabel || "Download Résumé"}
                <span className="material-symbols-outlined text-base">download</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-primary/20 pt-4 mt-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span className="text-white/60 text-[10px] sm:text-xs uppercase tracking-wide">
                    {stat.label}
                  </span>
                  <span className="text-white text-base sm:text-lg font-semibold">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </Container>
    </SectionWrapper>
  );
}