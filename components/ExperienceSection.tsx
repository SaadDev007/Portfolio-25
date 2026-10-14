"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Building2 } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { urlFor } from "@/lib/sanity.image";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { StatusDot } from "./ui/StatusDot";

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

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2024-07" -> "Jul 2024"; anything else is shown as entered
function formatDate(value?: string) {
  if (!value) return "";
  const m = value.trim().match(/^(\d{4})-(\d{1,2})$/);
  if (!m) return value;
  const month = MONTHS[Number(m[2]) - 1];
  return month ? `${month} ${m[1]}` : value;
}

function formatRange(e: Experience) {
  if (!e.startDate && !e.endDate) return "";
  const end = e.isCurrent ? "Present" : formatDate(e.endDate);
  return `${formatDate(e.startDate)} – ${end}`.trim();
}

export function ExperienceSection({ experience }: ExperienceProps) {
  const items = experience?.length ? experience : fallbackExperience;
  const reduce = useReducedMotion();

  const listRef = useRef<HTMLOListElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [stops, setStops] = useState<number[]>([]);
  const [litCount, setLitCount] = useState(0);

  // Line draws as the timeline scrolls through the viewport
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Where each node sits along the line (0..1)
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const h = list.offsetHeight || 1;
      setStops(
        nodeRefs.current.map((n) => {
          if (!n) return 1;
          const top = n.getBoundingClientRect().top - list.getBoundingClientRect().top;
          return (top + n.offsetHeight / 2) / h;
        })
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [items.length]);

  const updateLit = (v: number) => setLitCount(stops.filter((s) => v >= s - 0.01).length);
  useMotionValueEvent(scrollYProgress, "change", updateLit);
  useEffect(() => updateLit(scrollYProgress.get()), [stops]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <SectionWrapper
      id="experience"
      withParticles
      contained={false}
      className="py-16 md:py-24"
    >
      <Container>
        <SectionHeader index="02" label="EXPERIENCE" title="Experience" className="mb-10 md:mb-14" />

        <div className="relative mx-auto max-w-[980px]">
          {/* track + glowing progress line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-primary/15"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-2 left-[6.5px] top-2 w-[2px] origin-top bg-primary shadow-[0_0_10px_rgba(6,249,6,0.7)]"
            style={{ scaleY: reduce ? 1 : lineScale }}
          />

          <ol ref={listRef} className="flex flex-col gap-8 pl-8 md:gap-10 md:pl-12">
            {items.map((item, i) => {
              const logoUrl = item.logo
                ? urlFor(item.logo).width(120).height(120).fit("crop").url()
                : null;
              const lit = reduce || i < litCount;
              const range = formatRange(item);

              return (
                <li key={item._id} className="relative">
                  {/* timeline node */}
                  <span
                    ref={(el) => {
                      nodeRefs.current[i] = el;
                    }}
                    aria-hidden="true"
                    className={`absolute -left-8 top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-black transition-[border-color,box-shadow] duration-500 md:-left-12 ${
                      lit
                        ? "border-primary shadow-[0_0_12px_rgba(6,249,6,0.8)]"
                        : "border-primary/30"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                        lit ? "bg-primary" : "bg-primary/20"
                      }`}
                    />
                  </span>

                  <Reveal delay={0.05}>
                    <article className="card-interactive p-5 md:p-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                        {/* logo */}
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-tag border border-line bg-white/5 sm:h-14 sm:w-14">
                          {logoUrl ? (
                            <Image
                              src={logoUrl}
                              alt={`${item.company} logo`}
                              width={56}
                              height={56}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Building2 aria-hidden="true" className="h-5 w-5 text-ink-muted" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                            <h3 className="font-display text-[20px] font-semibold leading-7 tracking-[-0.01em] text-ink md:text-headline-md">
                              {item.role}
                            </h3>
                            {range && (
                              <span
                                className={`tag w-fit shrink-0 gap-2 whitespace-nowrap ${
                                  item.isCurrent ? "" : "border-line bg-transparent text-ink-muted"
                                }`}
                              >
                                {item.isCurrent && <StatusDot ping={false} />}
                                {range}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-label-lg text-ink-muted">
                            {item.company}
                          </p>
                        </div>
                      </div>

                      {item.summary?.length ? (
                        <ul className="mt-5 space-y-2.5">
                          {item.summary.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-body-md text-ink/80">
                              <span aria-hidden="true" className="select-none font-mono text-primary">
                                ›
                              </span>
                              <span className="min-w-0 break-words">{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {item.technologies?.length ? (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <li key={tech} className="tag">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </SectionWrapper>
  );
}
