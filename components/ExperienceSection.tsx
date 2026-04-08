import Image from "next/image";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { urlFor } from "@/lib/sanity.image";
import { Reveal } from "./Reveal";

export type Experience = {
  _id: string;
  company: string;
  role: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  summary?: string[];   // matches Sanity schema field name "summary"
  technologies?: string[];
  logo?: any;
};

type ExperienceProps = {
  experience?: Experience[];
};

const fallbackExperience: Experience[] = [
  {
    _id: "exp1",
    company: "Digital Solutions Inc.",
    role: "Senior Frontend Developer",
    startDate: "2020",
    isCurrent: true,
    summary: [
      "Led the development of scalable user interfaces for enterprise-level applications.",
      "Mentored junior developers and improved code quality by implementing a new testing framework.",
      "Resulted in a ~40% reduction in bugs.",
    ],
  },
  {
    _id: "exp2",
    company: "Creative Agency",
    role: "Web Developer",
    startDate: "2018",
    endDate: "2020",
    summary: [
      "Developed and maintained client websites with performance and responsive design in mind.",
      "Collaborated with designers to create accessible web experiences for diverse clients.",
    ],
  },
  {
    _id: "exp3",
    company: "Tech Startup",
    role: "Junior Developer",
    startDate: "2016",
    endDate: "2018",
    summary: [
      "Assisted in a flagship SaaS product, contributing to front-end and back-end features.",
      "Gained foundational experience in agile methodologies and version control systems.",
    ],
  },
];

function formatRange(e: Experience) {
  if (!e.startDate && !e.endDate) return "";
  const end = e.isCurrent ? "Present" : e.endDate || "";
  return `${e.startDate || ""} - ${end}`.trim();
}

export function ExperienceSection({ experience }: ExperienceProps) {
  const items = experience?.length ? experience : fallbackExperience;

  return (
    <SectionWrapper
      id="experience"
      withParticles
      contained={false}
      className="py-8 md:py-16"
    >
      <Container>
        <Reveal>
          <h2 className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] pb-8 md:pb-10 pt-2 text-center">
            Experience
          </h2>
        </Reveal>

        <div className="relative mx-auto max-w-[980px]">
          {/* timeline line — left-[10px] on mobile, left-[14px] on sm+ */}
          <div className="absolute left-[10px] sm:left-[14px] top-1 bottom-1 w-[2px] bg-primary/40 glow-dim" />

          <div className="flex flex-col gap-8 sm:gap-12">
            {items.map((item, i) => {
              const logoUrl = item.logo
                ? urlFor(item.logo).width(120).height(120).fit("crop").url()
                : null;

              return (
                <Reveal key={item._id} delay={i * 0.08}>
                  {/* pl-10 on mobile (40px), pl-14 sm, pl-16 md */}
                  <div className="relative pl-10 sm:pl-14 md:pl-16">
                    {/* timeline node */}
                    <div className="absolute left-[3px] sm:left-[7px] top-3 h-4 w-4 rounded-full border-2 border-primary bg-background-dark" />

                    <div className="flex gap-3 sm:gap-5">
                      {/* logo box — smaller on mobile */}
                      <div className="h-10 w-10 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-md border border-white/10 bg-white/5">
                        {logoUrl ? (
                          <Image
                            src={logoUrl}
                            alt={`${item.company} logo`}
                            width={56}
                            height={56}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full grid place-items-center text-white/40 text-[10px]">
                            logo
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-primary text-lg sm:text-xl md:text-2xl font-bold leading-tight">
                          {item.role}
                        </h3>

                        <p className="text-white/60 text-sm sm:text-base">
                          {item.company}
                          {formatRange(item) ? ` | ${formatRange(item)}` : ""}
                        </p>

                        {item.summary?.length ? (
                          <div className="mt-3 space-y-1.5 sm:space-y-2 text-white/80 text-sm leading-relaxed">
                            {item.summary.map((point, idx) => (
                              <p key={idx}>{point}</p>
                            ))}
                          </div>
                        ) : null}

                        {item.technologies?.length ? (
                          <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
                            {item.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="text-[10px] sm:text-xs font-semibold bg-primary/15 text-primary px-2 sm:px-3 py-1 rounded-full border border-primary/30"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}