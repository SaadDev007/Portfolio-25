import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import CertificateCard from "./CertificateCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {};

const certificates = [
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1747283889/33bfcc0e-bb94-4400-85a0-1f0ebc3bc5ec.png",
    title: "AWS Cloud Practitioner Essentials",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1746791905/Portfolio%202022/Coursera_BLA939XIKTVM_w6akx3.jpg",
    certUrl:
      "https://drive.google.com/file/d/1_7nOnpwgmpxjcAbBPCPk7n-0HlPjNvp-/view?usp=sharing",
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1747283995/1f44df78-f91f-43dc-a69e-a5803421d6cd.png",
    title: "Implementing the NIST Cybersecurity Framework CSF",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1746791525/Portfolio%202022/UC-38375417-0c28-4ff2-84ed-debb7502847c_rhxaba.jpg",
    certUrl:
      "https://drive.google.com/file/d/1fq9vq0X6V369J8SSd1611IZjhs-9d0e8/view?usp=sharing",
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1747283370/c788e612-d5d1-4678-b696-d0b1b35f129f.png",
    title: "Fundamentals of Digital Marketing",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1746791905/Portfolio%202022/Google_DM_certificate_p59wwn.jpg",
    certUrl:
      "https://drive.google.com/file/d/1K_oeA9O9pbaJ28d8qTGEeco8oCfPEkIo/view?usp=sharing",
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1747283493/1bd0c7af-ee49-43c9-a8da-4348d3cfad42.png",
    title: "Basic Introduction to Linux",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1746791905/Portfolio%202022/SimpliLearn_Linux_hy0z7q.jpg",
    certUrl:
      "https://drive.google.com/file/d/1UwPTjeQ3QB-pTIO-MPpI_kzlfjQXCggV/view?usp=sharing",
  },
];

function Certificates({}: Props) {
  // const [screenSize, setScreenSize] = useState({
  //   width: typeof window !== "undefined" ? window.innerWidth : 0,
  //   height: typeof window !== "undefined" ? window.innerHeight : 0,
  // });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const cardWidth = scrollRef.current.offsetWidth;
    const newIndex =
      direction === "right"
        ? Math.min(activeIndex + 1, certificates.length - 1)
        : Math.max(activeIndex - 1, 0);

    scrollRef.current.scrollTo({
      left: newIndex * cardWidth,
      behavior: "smooth",
    });

    setActiveIndex(newIndex);
    setScrollPosition(newIndex * cardWidth);
  };

  const handleScrollEvent = () => {
    if (!scrollRef.current) return;
    setScrollPosition(scrollRef.current.scrollLeft);

    // Update active index based on scroll position
    const cardWidth = scrollRef.current.offsetWidth;
    const newIndex = Math.round(scrollRef.current.scrollLeft / cardWidth);
    setActiveIndex(newIndex);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null); // Reset touchEnd
    setTouchStart(e.targetTouches[0].clientX);
  };

  // const onTouchMove = (e: React.TouchEvent) => {
  //   setTouchEnd(e.targetTouches[0].clientX);
  // };

  // const onTouchEnd = () => {
  //   if (!touchStart || !touchEnd) return;

  //   const distance = touchStart - touchEnd;
  //   const isSignificantSwipe = Math.abs(distance) > minSwipeDistance;

  //   if (isSignificantSwipe) {
  //     // Swipe left (negative distance) -> previous slide
  //     // Swipe right (positive distance) -> next slide
  //     if (distance > 0) {
  //       handleScroll("right");
  //     } else {
  //       handleScroll("left");
  //     }
  //   }
  // };

  // Go to a specific index when clicking on pagination dots
  const goToIndex = (index: number) => {
    if (!scrollRef.current) return;

    const cardWidth = scrollRef.current.offsetWidth;
    scrollRef.current.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  // Calculate the appropriate heading based on screen size
  // const getHeadingStyles = () => {
  //   const baseStyles = "uppercase text-gray-500";

  //   if (screenSize.width < 640) {
  //     return `${baseStyles} top-14 tracking-[8px] text-2xl`;
  //   } else if (screenSize.width < 768) {
  //     return `${baseStyles} top-16 tracking-[12px] text-lg`;
  //   } else {
  //     return `${baseStyles} top-20 tracking-[20px] text-xl`;
  //   }
  // };

  // Calculate top padding based on screen size
  // const getContentPadding = () => {
  //   if (screenSize.width < 640) {
  //     return "pt-28";
  //   } else if (screenSize.width < 768) {
  //     return "pt-32";
  //   } else if (screenSize.width < 1024) {
  //     return "pt-36";
  //   } else {
  //     return "pt-48";
  //   }
  // };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative flex flex-col min-h-[90vh] sm:min-h-0 md:h-auto 
      max-w-full px-3 sm:px-6 md:px-10 justify-evenly mx-auto items-center pt-24"
      id="certifications"
    >
      <h3 className="absolute top-20 sm:top-24 uppercase tracking-[10px] sm:tracking-[20px] text-gray-500 text-xl sm:text-2xl ">
        Certifications
      </h3>

      <div className="w-full flex flex-col items-center pt-24 sm:pt-32 md:pt-36 lg:pt-48 mb-10">
        {/* Card container with snap scrolling */}
        <div
          ref={scrollRef}
          // onScroll={handleScrollEvent}
          onTouchStart={onTouchStart}
          // onTouchMove={onTouchMove}
          // onTouchEnd={onTouchEnd}
          className="w-full flex overflow-x-hidden snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {certificates.map((certificate, index) => (
            <div
              key={index}
              className="min-w-full snap-center flex justify-center px-1 sm:px-3 md:px-5"
            >
              <CertificateCard {...certificate} />
            </div>
          ))}
        </div>

        {/* Navigation buttons*/}
        <div className="flex justify-between w-full absolute px-2 top-1/2 pt-20">
          <button
            onClick={() => handleScroll("left")}
            disabled={activeIndex === 0}
            className={`bg-gray-900 hover:bg-black text-[#F7AB0A] p-2 rounded-full 
                    transition-opacity ${
                      activeIndex === 0
                        ? "opacity-30 cursor-not-allowed"
                        : "opacity-90"
                    }`}
            aria-label="Previous certificate"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => handleScroll("right")}
            disabled={activeIndex === certificates.length - 1}
            className={`bg-gray-800/50 hover:bg-gray-800/80 text-[#F7AB0A] p-2 rounded-full 
                    transition-opacity ${
                      activeIndex === certificates.length - 1
                        ? "opacity-30 cursor-not-allowed"
                        : "opacity-90"
                    }`}
            aria-label="Next certificate"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Pagination indicators - enhanced for better visibility and usability */}
        <div className="flex justify-center mt-6 sm:mt-6 space-x-2 sm:space-x-3">
          {certificates.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "bg-yellow-500 w-5 sm:w-6"
                  : "bg-gray-500 w-1.5 sm:w-2 hover:bg-gray-400"
              }`}
              aria-label={`Go to certificate ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Certificates;
