import Head from "next/head";
import { useEffect, useState } from "react";
import About from "../components/About";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import WorkExperience from "../components/WorkExperience";
import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";

export default function Home() {
  // State to track if the device is mobile
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect if device is mobile
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice =
        /android|webos|iphone|ipad|ipod|blackberry|windows phone/i.test(
          userAgent
        );
      setIsMobile(isMobileDevice);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Smooth scroll polyfill only if needed
    if (
      typeof window !== "undefined" &&
      !("scrollBehavior" in document.documentElement.style)
    ) {
      import("smoothscroll-polyfill").then((smoothscroll) => {
        smoothscroll.polyfill();
      });
    }

    // Handle internal link scrolling with different behavior for mobile and desktop
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" &&
        target.getAttribute("href")?.startsWith("#")
      ) {
        const id = target.getAttribute("href");
        const element = document.querySelector(id!);
        if (element) {
          e.preventDefault();
          const yOffset = -80; // Adjust based on your header height
          const y =
            element.getBoundingClientRect().top + window.pageYOffset + yOffset;

          // Apply smooth scrolling only on mobile
          window.scrollTo({
            top: y,
            behavior: isMobile ? "smooth" : "auto",
          });
        }
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => {
      document.removeEventListener("click", handleLinkClick);
      window.removeEventListener("resize", checkMobile);
    };
  }, [isMobile]);

  // Apply snap scrolling only on desktop
  const scrollClass = isMobile
    ? "bg-[rgb(36,36,36)] text-white h-screen snap-y snap-mandatory overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80"
    : "bg-[rgb(36,36,36)] text-white h-screen overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80";

  return (
    <div className={scrollClass}>
      <Head>
        <title>Saad's Portfolio</title>
        <meta
          name="description"
          content="Software Engineer portfolio showcasing skills and experience"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <main>
        <section id="hero" className="snap-start h-screen">
          <Hero />
        </section>

        <section id="about" className="snap-center h-screen">
          <About />
        </section>

        <section id="experience" className="snap-center h-screen">
          <WorkExperience />
        </section>

        <section id="skills" className="snap-center h-screen">
          <Skills />
        </section>

        {/* Footer section */}
        <footer className="fixed bottom-4 sm:bottom-5 left-1/2 transform -translate-x-1/2 z-30">
          <div className="flex items-center justify-center">
            <a
              href="#hero"
              aria-label="Back to top"
              className="bg-gray-800 bg-opacity-80 rounded-full p-2 hover:bg-opacity-70 transition-all duration-200"
            >
              <ArrowCircleUpIcon className="text-white text-4xl md:text-5xl lg:text-6xl hover:text-gray-300 transition-all duration-200" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
