import Head from "next/head";
import { useEffect, useRef, useState } from "react";
import About from "../components/About";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import WorkExperience from "../components/WorkExperience";
import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";
import Certificates from "../components/Certificates";
import Footer from "../components/Footer";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroBottom = heroRef.current.getBoundingClientRect().bottom;
        setShowBackToTop(heroBottom < 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  // State to track if the device is mobile
  // const [isMobile, setIsMobile] = useState(false);

  // // const [showBackToTop, setShowBackToTop] = useState(false);

  // useEffect(() => {
  //   // Detect if device is mobile
  //   const checkMobile = () => {
  //     const userAgent = navigator.userAgent.toLowerCase();
  //     const isMobileDevice =
  //       /android|webos|iphone|ipad|ipod|blackberry|windows phone/i.test(
  //         userAgent
  //       );
  //     setIsMobile(isMobileDevice);
  //   };
  //   // const handleScroll = () => {
  //   //   if (window.scrollY > 00) {
  //   //     setShowBackToTop(true);
  //   //   } else {
  //   //     setShowBackToTop(false);
  //   //   }
  //   // };

  //   checkMobile();
  //   window.addEventListener("resize", checkMobile);
  //   // window.addEventListener("scroll", handleScroll);

  //   // Smooth scroll polyfill only if needed
  //   if (
  //     typeof window !== "undefined" &&
  //     !("scrollBehavior" in document.documentElement.style)
  //   ) {
  //     import("smoothscroll-polyfill").then((smoothscroll) => {
  //       smoothscroll.polyfill();
  //     });
  //   }

  //   // Handle internal link scrolling with different behavior for mobile and desktop
  //   const handleLinkClick = (e: MouseEvent) => {
  //     const target = e.target as HTMLElement;
  //     if (
  //       target.tagName === "A" &&
  //       target.getAttribute("href")?.startsWith("#")
  //     ) {
  //       const id = target.getAttribute("href");
  //       const element = document.querySelector(id!);
  //       if (element) {
  //         e.preventDefault();
  //         const yOffset = -80; // Adjust based on your header height
  //         const y =
  //           element.getBoundingClientRect().top + window.pageYOffset + yOffset;

  //         // Apply smooth scrolling only on mobile
  //         window.scrollTo({
  //           top: y,
  //           behavior: isMobile ? "smooth" : "auto",
  //         });
  //       }
  //     }
  //   };

  //   document.addEventListener("click", handleLinkClick);
  //   return () => {
  //     document.removeEventListener("click", handleLinkClick);
  //     window.removeEventListener("resize", checkMobile);
  //     // window.removeEventListener("scroll", handleScroll);
  //   };
  // }, [isMobile]);

  // // Apply snap scrolling only on desktop
  // const scrollClass = isMobile
  //   ? "bg-[rgb(36,36,36)] text-white h-screen snap-y snap-mandatory overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80"
  //   : "bg-[rgb(36,36,36)] text-white h-screen overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80";
  // Container class that won't cause double scrollbar
  const containerClass =
    "bg-[rgb(36,36,36)] text-white scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80";

  return (
    <div className={containerClass}>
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
        <link
          href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <main>
        <section id="header" className="snap-start">
          <Header />
        </section>

        <section id="hero" ref={heroRef}>
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="experience">
          <WorkExperience />
        </section>
        <section id="certifications">
          <Certificates />
        </section>

        <section id="skills" className="snap-center ">
          <Skills />
        </section>

        {/* Footer section */}
        <section id="footer">
          <Footer />
        </section>

        <AnimatePresence>
          {showBackToTop && (
            <motion.div
              className="fixed bottom-8 right-8 z-50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2 }}
            >
              <a
                href="#header"
                aria-label="Back to top"
                className="bg-[#F7AB0A]/80 rounded-full p-2 hover:bg-[#F7AB0A]/60 transition-all duration-200 flex items-center justify-center shadow-lg"
              >
                <ArrowCircleUpIcon className="text-[rgb(36,36,36)] text-4xl md:text-5xl hover:text-gray-700 transition-all duration-200" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
