import Link from "next/link";
import { ArrowRight, Download, MapPin, Terminal } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { Typewriter } from "./Typewriter";
import { HeroBackground, HeroOverlay } from "./HeroBackground";
import { StatusDot } from "./ui/StatusDot";
import { CountUp } from "./ui/CountUp";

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

  const name = data.name || "Your Name";
  const role = data.role || "Full-Stack Software Engineer";
  const location = data.location || "Remote · Open to opportunities";
  const availabilityLabel = data.availabilityLabel || "Available for";
  const availabilityValue = data.availabilityValue || "Full-time · Contract · Remote";
  const badge = data.highlightBadge || "Full-Stack Engineer · TypeScript · Next.js";
  const stack = badge
    .split("·")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <SectionWrapper
      id="home"
      withParticles
      contained={false}
      background={<HeroBackground />}
      overlay={<HeroOverlay />}
      className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: bio + CTAs. Right column stays open so the 3D scene shows through. */}
          <div className="flex flex-col items-start lg:col-span-7">
            <Reveal delay={0.05}>
              <span aria-hidden="true" className="pill text-primary">
                <Terminal className="h-3.5 w-3.5" />
                {"> whoami"}
                <span className="ml-0.5 inline-block h-3.5 w-1.5 bg-primary" />
              </span>
            </Reveal>

            <Reveal delay={0.1} className="w-full">
              <h1 className="mt-5 font-display text-display-mobile text-ink sm:text-[44px] sm:leading-[52px] lg:text-display">
                <span className="sr-only">{name}</span>
                {/* invisible copy reserves the line so typing doesn't shift layout */}
                <span aria-hidden="true" className="relative block">
                  <span className="invisible">{name}</span>
                  <span className="absolute inset-0">
                    <Typewriter text={name} cursor={false} />
                  </span>
                </span>
              </h1>

              <p className="mt-3 font-mono text-label-lg uppercase tracking-[0.12em] text-primary sm:text-[15px] sm:leading-6">
                {role}
              </p>

              {stack.length > 0 && (
                <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
                  {stack.map((s) => (
                    <li key={s} className="tag bg-black/60 backdrop-blur-md">
                      {s}
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-5 max-w-xl text-body-md text-ink/85 sm:text-body-lg">
                {data.description ||
                  "I design and build performant web applications with delightful user experiences, clean APIs, and scalable cloud-native architectures."}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="pill text-ink/80">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                  {location}
                </span>
                <span className="pill border-primary/30 text-primary">
                  <StatusDot pings={4} />
                  <span>
                    {availabilityLabel}
                    {": "}
                    {availabilityValue}
                  </span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={data.primaryCtaHref || "#projects"} className="btn-primary">
                  {data.primaryCtaLabel || "View Projects"}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>

                <Link
                  href={data.resumeUrl || data.secondaryCtaHref || "#experience"}
                  target="_blank"
                  className="btn-ghost"
                >
                  {data.secondaryCtaLabel || "Download Résumé"}
                  <Download aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

        </div>

        {/* Stats: telemetry counters */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:mt-16 lg:gap-6">
          {stats.map((stat, i) => {
            const numeric = /\d/.test(stat.value);
            return (
              <Reveal
                key={stat.label}
                delay={0.35 + i * 0.08}
                // two numeric counters share a row on phones; text stats span it
                className={`h-full ${numeric ? "" : "col-span-2 md:col-span-1"}`}
              >
                <div className="card-interactive flex h-full flex-col justify-between gap-3 bg-surface/80 p-5 backdrop-blur-md sm:p-6">
                  <span className="font-mono text-label-md uppercase text-ink-muted">
                    {stat.label}
                  </span>
                  {numeric ? (
                    <CountUp
                      value={stat.value}
                      className="font-display text-[40px] font-bold leading-none tracking-[-0.03em] text-primary sm:text-[44px] lg:text-display"
                    />
                  ) : (
                    <span className="font-display text-headline-sm font-semibold text-ink">
                      {stat.value}
                    </span>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </SectionWrapper>
  );
}
