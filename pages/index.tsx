import Head from "next/head";
import { useEffect, useState } from "react";
import About from "../components/About";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import WorkExperience from "../components/WorkExperience";
import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";
import Certificates from "../components/Certificates";
import Footer from "../components/Footer";

export default function Home() {
  // State to track if the device is mobile
  const [isMobile, setIsMobile] = useState(false);

  // const [showBackToTop, setShowBackToTop] = useState(false);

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
    // const handleScroll = () => {
    //   if (window.scrollY > 00) {
    //     setShowBackToTop(true);
    //   } else {
    //     setShowBackToTop(false);
    //   }
    // };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    // window.addEventListener("scroll", handleScroll);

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
      // window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobile]);

  // // Apply snap scrolling only on desktop
  // const scrollClass = isMobile
  //   ? "bg-[rgb(36,36,36)] text-white h-screen snap-y snap-mandatory overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80"
  //   : "bg-[rgb(36,36,36)] text-white h-screen overflow-y-scroll overflow-x-hidden z-0 scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80";
  // Container class that won't cause double scrollbar
  const containerClass =
    "bg-[rgb(36,36,36)] text-white scrollbar scrollbar-track-gray-400/20 scrollbar-thumb-[#F7AB0A]/80";

  const contentClass = isMobile ? "snap-y snap-mandatory" : "";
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
      </Head>

      <Header />

      <main className={contentClass}>
        <section id="hero" className="snap-start h-screen">
          <Hero />
        </section>

        <section id="about" className="snap-center ">
          <About />
        </section>

        <section id="experience" className="snap-center ">
          <WorkExperience />
        </section>
        <section id="certifications" className="snap-center ">
          <Certificates />
        </section>

        <section id="skills" className="snap-center ">
          <Skills />
        </section>

        {/* Footer section */}
        <section id="footer" className="snap-center">
          <Footer />
        </section>

        <div className="fixed bottom-8 right-8 z-50">
          <a
            href="#hero"
            aria-label="Back to top"
            className="bg-[#F7AB0A]/80 rounded-full p-2 hover:bg-[#F7AB0A]/60 transition-all duration-200 flex items-center justify-center shadow-lg"
          >
            <ArrowCircleUpIcon className="text-[rgb(36,36,36)] text-4xl md:text-5xl hover:text-gray-700 transition-all duration-200" />
          </a>
        </div>
      </main>
    </div>
  );
}
