"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "./Container";

type NavItem = {
  label: string;
  href: string;
};

type HeaderProps = {
  title?: string;
  navItems?: NavItem[];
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
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const items = navItems.length ? navItems : defaultNav;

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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-dark/80 backdrop-blur-md">
      <Container>
        <div className="flex items-center justify-between py-4">
          {/* brand */}
          <div className="flex items-center gap-3 text-white">
            <span className="material-symbols-outlined text-primary text-xl glow-dim">
              data_object
            </span>
            <h2 className="text-white text-base sm:text-lg font-bold leading-tight tracking-[0.18em] uppercase">
              {title}
            </h2>
          </div>

          {/* desktop nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {items.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`
                    relative text-xs font-semibold uppercase tracking-[0.22em]
                    transition-colors duration-200 pb-1
                    ${active ? "text-primary" : "text-white/60 hover:text-white/90"}
                  `}
                >
                  {item.label}

                  {/* sliding underline — shared layoutId so it animates between items */}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-primary"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* hamburger — morphs to X */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <motion.span
              className="material-symbols-outlined text-[28px] leading-none"
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {open ? "close" : "menu"}
            </motion.span>
          </button>
        </div>
      </Container>

      {/* mobile menu */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden w-full border-t border-primary/20 bg-black/95"
          >
            <Container>
              <motion.div
                className="py-4 flex flex-col gap-1"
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
                        className={`
                          flex items-center gap-3 py-3 text-xs font-semibold uppercase
                          tracking-[0.22em] transition-colors duration-200
                          border-b border-white/5 last:border-0
                          ${active ? "text-primary" : "text-white/70 hover:text-white/90"}
                        `}
                      >
                        {/* glowing dot for active state on mobile */}
                        <span
                          className={`
                            w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300
                            ${active
                              ? "bg-primary shadow-[0_0_6px_rgba(6,249,6,0.9)]"
                              : "bg-white/20"
                            }
                          `}
                        />
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}