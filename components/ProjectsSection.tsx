"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, ExternalLink, Play, X } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { urlFor } from "@/lib/sanity.image";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui/SectionHeader";
import { GithubIcon } from "./ui/BrandIcons";

export type Project = {
  _id: string;
  title: string;
  shortDescription?: string;
  techStack?: string[];
  highlight?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  thumbnail?: any;
};

type ProjectsProps = {
  projects?: Project[];
};

const fallbackProjects: Project[] = [
  {
    _id: "alpha",
    title: "Project Alpha",
    shortDescription:
      "A web application for data visualization, built with React and D3.js, providing interactive charts and dashboards.",
    techStack: ["React", "D3.js", "Node.js"],
  },
  {
    _id: "beta",
    title: "Project Beta",
    shortDescription:
      "An e-commerce platform with a custom CMS, developed using Next.js for server-side rendering and Stripe for payments.",
    techStack: ["Next.js", "Stripe", "GraphQL"],
  },
  {
    _id: "gamma",
    title: "Project Gamma",
    shortDescription:
      "A mobile-first social networking app built with Flutter, featuring real-time chat powered by Firebase.",
    techStack: ["Flutter", "Firebase", "Dart"],
  },
];

const FEATURED_COUNT = 3;
const COMPACT_PREVIEW = 3;

function toEmbedUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") && u.searchParams.get("v")) {
      return `https://www.youtube.com/embed/${u.searchParams.get("v")}?autoplay=1&rel=0`;
    }
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "");
      return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    }
    return url;
  } catch {
    return url;
  }
}

// Sanity image refs encode dimensions: image-<hash>-<w>x<h>-<ext>
function isPortraitish(thumbnail: any) {
  const ref: string | undefined = thumbnail?.asset?._ref;
  const m = ref?.match(/-(\d+)x(\d+)-[a-z]+$/);
  if (!m) return false;
  return Number(m[1]) / Number(m[2]) < 1.4;
}

function sysLabel(i: number) {
  return `SYS://0x${(i + 1).toString(16).toUpperCase().padStart(2, "0")}`;
}

function ProjectThumb({
  project,
  sizes,
  onPlay,
}: {
  project: Project;
  sizes: string;
  onPlay: (p: Project) => void;
}) {
  const thumbUrl = project.thumbnail
    ? urlFor(project.thumbnail).width(1200).fit("max").auto("format").url()
    : null;
  const contain = isPortraitish(project.thumbnail);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-card border border-line bg-[radial-gradient(ellipse_at_center,#111a11_0%,#050705_70%)]">
      {thumbUrl ? (
        <Image
          src={thumbUrl}
          alt={project.title}
          fill
          sizes={sizes}
          className={`transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.06] ${
            contain ? "object-contain p-3" : "object-cover"
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-label-md text-ink-muted">
          Add thumbnail in Sanity
        </div>
      )}

      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

      {project.videoUrl && (
        <button
          onClick={() => onPlay(project)}
          aria-label={`Play ${project.title}`}
          className="absolute inset-0 flex items-center justify-center rounded-card"
        >
          <motion.span
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/60 bg-black/70 text-primary backdrop-blur-md transition-shadow hover:shadow-glow-btn sm:h-16 sm:w-16"
          >
            <Play aria-hidden="true" className="ml-0.5 h-6 w-6 fill-current" />
          </motion.span>
        </button>
      )}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <div className="flex items-center gap-5 font-mono text-label-lg uppercase">
      {project.liveUrl && (
        <Link
          href={project.liveUrl}
          target="_blank"
          className="-my-3 inline-flex items-center gap-1.5 rounded-tag py-3 text-primary transition-colors hover:text-ink"
        >
          Live
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      )}
      {project.githubUrl && (
        <Link
          href={project.githubUrl}
          target="_blank"
          className="-my-3 inline-flex items-center gap-1.5 rounded-tag py-3 text-ink-muted transition-colors hover:text-ink"
        >
          Code
          <GithubIcon className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

function Tags({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function ProjectsSection({ projects }: ProjectsProps) {
  const items = projects?.length ? projects : fallbackProjects;
  const [active, setActive] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  // When collapsing from far down the expanded list, bring the grid back into
  // view first; otherwise the page shrinks under the reader (worst on mobile).
  const toggleShowAll = () => {
    if (showAll && gridRef.current) {
      const top = gridRef.current.getBoundingClientRect().top;
      if (top < 0) {
        window.scrollTo({
          top: top + window.scrollY - 96,
          behavior: reduce ? "auto" : "smooth",
        });
      }
    }
    setShowAll((s) => !s);
  };

  const featured = items.slice(0, FEATURED_COUNT);
  const rest = items.slice(FEATURED_COUNT);
  const visibleRest = showAll ? rest : rest.slice(0, COMPACT_PREVIEW);
  const canToggle = rest.length > COMPACT_PREVIEW;

  const activeEmbed = useMemo(() => {
    if (!active?.videoUrl) return null;
    return toEmbedUrl(active.videoUrl);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <SectionWrapper
      id="projects"
      contained={false}
      className="py-16 md:py-24"
      withParticles
    >
      <Container>
        <SectionHeader index="01" label="PROJECTS" title="Projects" className="mb-10 md:mb-14" />

        {/* Featured: large cards */}
        <div className="flex flex-col gap-6 md:gap-8">
          {featured.map((p, i) => (
            <Reveal key={p._id} delay={i * 0.06}>
              <article className="card-interactive group grid grid-cols-1 items-center gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-8">
                <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
                  <span aria-hidden="true" className="tag w-fit border-line bg-surface-hover">
                    {sysLabel(i)}
                  </span>

                  <h3 className="font-display text-[22px] font-semibold leading-8 tracking-[-0.01em] text-ink sm:text-headline-md">
                    {p.title}
                  </h3>

                  {p.shortDescription && (
                    <p className="text-body-md text-ink/80">{p.shortDescription}</p>
                  )}

                  <Tags items={p.techStack} />
                  <ProjectLinks project={p} />
                </div>

                <div className="order-first lg:order-last lg:col-span-5">
                  <ProjectThumb
                    project={p}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    onPlay={setActive}
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Remaining: compact grid */}
        {rest.length > 0 && (
          <motion.ul ref={gridRef} layout className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-8 lg:grid-cols-3">
            <AnimatePresence initial={false}>
              {visibleRest.map((p, i) => (
                <motion.li
                  key={p._id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.05 }}
                  className="h-full"
                >
                  <article className="card-interactive group flex h-full flex-col gap-4 p-4">
                    <ProjectThumb
                      project={p}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      onPlay={setActive}
                    />
                    <div className="flex flex-1 flex-col gap-3 px-1 pb-1">
                      <span aria-hidden="true" className="font-mono text-label-sm text-primary">
                        {sysLabel(i + FEATURED_COUNT)}
                      </span>
                      <h3 className="font-display text-headline-sm font-semibold text-ink">
                        {p.title}
                      </h3>
                      {p.shortDescription && (
                        <p className="text-body-sm text-ink/70">{p.shortDescription}</p>
                      )}
                      <div className="mt-auto flex flex-col gap-3 pt-1">
                        <Tags items={p.techStack} />
                        <ProjectLinks project={p} />
                      </div>
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}

        {canToggle && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={toggleShowAll}
              aria-expanded={showAll}
              className="btn-ghost"
            >
              {showAll ? "Show fewer projects" : `Show all projects (${items.length})`}
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </Container>

      {/* Video Modal */}
      <AnimatePresence>
        {active?.videoUrl && activeEmbed && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="w-full max-w-4xl overflow-hidden rounded-card border border-line-strong bg-surface shadow-glow"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="truncate pr-4 font-mono text-label-lg uppercase text-ink">
                  {active.title}
                </p>
                <button
                  onClick={() => setActive(null)}
                  className="shrink-0 rounded-tag p-1 text-ink-muted hover:text-ink"
                  aria-label="Close"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={activeEmbed}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  title={active.title}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
