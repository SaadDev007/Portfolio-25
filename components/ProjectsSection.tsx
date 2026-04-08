"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper } from "./SectionWrapper";
import { Container } from "./Container";
import { urlFor } from "@/lib/sanity.image";
import { Reveal } from "./Reveal";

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

export function ProjectsSection({ projects }: ProjectsProps) {
  const items = projects?.length ? projects : fallbackProjects;
  const [active, setActive] = useState<Project | null>(null);

  const activeEmbed = useMemo(() => {
    if (!active?.videoUrl) return null;
    return toEmbedUrl(active.videoUrl);
  }, [active]);

  return (
    <SectionWrapper
      id="projects"
      contained={false}
      className="py-8 md:py-16"
      withParticles
    >
      <Container>
        <Reveal>
          <h2 className="text-white text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] pb-8 md:pb-10 pt-2 text-center">
            Projects
          </h2>
        </Reveal>

        {/* gap-6 on mobile, gap-8 on md, gap-12 on lg */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {items.map((p, i) => {
            const thumbUrl = p.thumbnail
              ? urlFor(p.thumbnail).width(900).height(520).fit("crop").url()
              : null;

            return (
              <Reveal key={p._id} delay={i * 0.08}>
                <article className="w-full group bg-white/5 border border-primary/20 rounded-xl overflow-hidden shadow-soft hover:border-primary transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02]">
                  {/* Thumbnail */}
                  <div className="relative w-full aspect-video bg-black/40 overflow-hidden">
                    {thumbUrl ? (
                      <Image
                        src={thumbUrl}
                        alt={p.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        priority={false}
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm">
                        Add thumbnail in Sanity
                      </div>
                    )}

                    {/* vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

                    {p.videoUrl && (
                      <button
                        onClick={() => setActive(p)}
                        aria-label={`Play ${p.title}`}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <motion.div
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.98 }}
                          className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-primary/90 shadow-soft flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-black text-2xl sm:text-3xl">
                            play_arrow
                          </span>
                        </motion.div>
                      </button>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
                    <h3 className="text-primary text-xl sm:text-2xl font-bold">
                      {p.title}
                    </h3>

                    {p.shortDescription && (
                      <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                        {p.shortDescription}
                      </p>
                    )}

                    {p.techStack?.length ? (
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {p.techStack.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] sm:text-xs font-semibold bg-primary/20 text-primary px-2 sm:px-3 py-1 rounded-full border border-primary/30"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    {(p.githubUrl || p.liveUrl) && (
                      <div className="pt-1 flex gap-4 text-xs text-white/70">
                        {p.githubUrl && (
                          <Link
                            href={p.githubUrl}
                            target="_blank"
                            className="hover:text-primary transition-colors inline-flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-xs">code</span>
                            Code
                          </Link>
                        )}
                        {p.liveUrl && (
                          <Link
                            href={p.liveUrl}
                            target="_blank"
                            className="hover:text-primary transition-colors inline-flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-xs">open_in_new</span>
                            Live
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>

      {/* Video Modal */}
      <AnimatePresence>
        {active?.videoUrl && activeEmbed && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-3 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="w-full max-w-4xl bg-black border border-primary/30 rounded-2xl overflow-hidden"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-primary/20">
                <p className="text-white text-sm sm:text-base font-semibold truncate pr-4">{active.title}</p>
                <button
                  onClick={() => setActive(null)}
                  className="text-white/70 hover:text-white shrink-0"
                  aria-label="Close"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="relative w-full aspect-video bg-black">
                <iframe
                  src={activeEmbed}
                  className="absolute inset-0 w-full h-full"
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