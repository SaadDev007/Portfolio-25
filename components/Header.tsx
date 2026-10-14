"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Braces, FileText, Menu, X } from "lucide-react";
import { Container } from "./Container";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

type NavItem = {
  label: string;
  href: string;
};

type HeaderProps = {
  title?: string;
  navItems?: NavItem[];
  resumeUrl?: string;
  github?: string;
  linkedin?: string;
};

const defaultNav: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header({
  title = "SAAD ILYAS",
  navItems = defaultNav,
  resumeUrl,
  github,
  linkedin,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const items = navItems.length ? navItems : defaultNav;

  // Thin scroll-progress bar under the header
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = items.map((item) => item.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    // Track intersection ratios per section
    const visibleSections = new Map<string, number>();

    const pickActive = () => {
      if (visibleSections.size === 0) return;
      let bestId = "";
      let bestRatio = -1;
      visibleSections.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });
      if (bestId) setActiveId(bestId);
    };

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleSections.set(id, entry.intersectionRatio);
            } else {
              visibleSections.delete(id);
            }
            pickActive();
          });
        },
        {
          // Top offset accounts for sticky header (~64px)
          // Bottom offset ensures section must be meaningfully visible
          rootMargin: "-64px 0px -40% 0px",
          threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [items]);

  const isActive = (href: string) => href === `#${activeId}`;

  const socials = [
    github && { href: github, label: "GitHub", Icon: GithubIcon },
    linkedin && { href: linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof GithubIcon }[];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-surface/85 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* brand */}
          <a href="#home" className="flex items-center gap-3 rounded-tag text-ink">
            <Braces
              aria-hidden="true"
              className="glow-dim h-5 w-5 text-primary drop-shadow-[0_0_6px_rgba(6,249,6,0.6)]"
              strokeWidth={2.25}
            />
            <span className="select-none font-display text-[15px] font-bold uppercase leading-tight tracking-[0.2em] sm:text-headline-sm sm:font-bold">
              {title}
            </span>
          </a>

          <div className="flex items-center gap-6">
            {/* desktop nav */}
            <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
              {items.map((item) => {
                const active = isActive(item.href);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "location" : undefined}
                    className={`relative pb-1 font-mono text-label-md uppercase tracking-[0.12em] transition-colors duration-200 ${
                      active ? "font-semibold text-primary" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}

                    {/* sliding underline — shared layoutId so it animates between items */}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-px bg-primary shadow-[0_0_8px_rgba(6,249,6,0.8)]"
                        initial={false}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost btn-sm hidden sm:inline-flex"
                >
                  <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                  Resume
                </a>
              )}

              {socials.length > 0 && (
                <div className="hidden items-center sm:flex">
                  {socials.map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="rounded-tag p-2 text-ink-muted transition-colors hover:bg-surface-hover hover:text-primary"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  ))}
                </div>
              )}

              {/* hamburger — morphs to X */}
              <button
                className="rounded-tag p-1.5 text-ink lg:hidden"
                onClick={() => setOpen((o) => !o)}
                aria-label="Toggle navigation"
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <motion.span
                  className="block"
                  animate={{ rotate: open ? 90 : 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  {open ? (
                    <X aria-hidden="true" className="h-6 w-6" />
                  ) : (
                    <Menu aria-hidden="true" className="h-6 w-6" />
                  )}
                </motion.span>
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* scroll progress */}
      <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px">
        <motion.div
          className="h-full origin-left bg-primary shadow-[0_0_8px_rgba(6,249,6,0.8)]"
          style={{ scaleX: progress }}
        />
      </div>

      {/* mobile menu */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full overflow-hidden border-t border-line bg-black/95 lg:hidden"
          >
            <Container>
              <motion.div
                className="flex flex-col gap-1 py-4"
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.04, delayChildren: 0.05 },
                  },
                  closed: {
                    transition: { staggerChildren: 0.02, staggerDirection: -1 },
                  },
                }}
              >
                {items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      variants={{
                        open: { opacity: 1, x: 0 },
                        closed: { opacity: 0, x: -8 },
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 border-b border-white/5 py-3 font-mono text-label-lg uppercase tracking-[0.14em] transition-colors duration-200 ${
                          active ? "text-primary" : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {/* glowing dot for active state on mobile */}
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                            active
                              ? "bg-primary shadow-[0_0_6px_rgba(6,249,6,0.9)]"
                              : "bg-white/20"
                          }`}
                        />
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}

                {(resumeUrl || socials.length > 0) && (
                  <motion.div
                    className="flex flex-wrap items-center gap-3 pt-4 sm:hidden"
                    variants={{
                      open: { opacity: 1, x: 0 },
                      closed: { opacity: 0, x: -8 },
                    }}
                  >
                    {resumeUrl && (
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost btn-sm"
                      >
                        <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                        Resume
                      </a>
                    )}
                    {socials.map(({ href, label, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="rounded-tag border border-line p-2 text-ink-muted transition-colors hover:text-primary"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </a>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
