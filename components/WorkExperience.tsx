import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import ExperienceCard from "./ExperienceCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {};
const experiences = [
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1721882464/CNNC_logo_hkxagd.jpg",
    title: "Software Engineer",
    companyName: "China National Nuclear Corporation",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1733387787/Power-BI-Logo_ubgrax.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198828/1012818_code_development_logo_nodejs_icon_ri4ljq.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1174949_js_react_js_logo_react_react_native_icon_lfq0wi.png",
    ],
    startDate: "July, 2024",
    endDate: "Present",
    bulletPoints: [
      "Contributing to the development and enhancement of an in-house ERP system",
      "Conducting data analysis to derive actionable insights & improving the WANO performance index for nuclear plants using Python and Power BI",
      "Assisting in the implementation of the NIST Cybersecurity Framework to ensure robust security measures and compliance",
      "Providing technical guidance and mentorship to junior team members, fostering a  culture of continuous learning and growth",
    ],
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1716199299/iNetic_c7k2dx.jpg",
    title: "Full Stack Developer",
    companyName: "Iterranetic",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1670028861/Portfolio%202022/pngegg_zwovzz.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1006880_coding_development_js_laravel_logo_icon_dkusch.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1174949_js_react_js_logo_react_react_native_icon_lfq0wi.png",
    ],
    startDate: "November 2023",
    endDate: "June 2024",
    bulletPoints: [
      "Developed full stack food delivery application for Saudi based client using Laravel and MySQL",
      "Developed analytics dashboard for sales and orders data",
      "Contributed to the development of Frontend Code Review CRM in MERN stack",
    ],
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1716199299/ns-logo1_tazoez.jpg",
    title: "Full Stack Developer",
    companyName: "Netshore",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198930/nestjs.256x255_pcfztf.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199019/pngwing.com_ipftr0.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716200161/pngwing.com_2_u8zhq3.png",
    ],
    startDate: "February 2023",
    endDate: "November 2023",
    bulletPoints: [
      "Developed FixSirat Web application from scratch: https://fixsirat.netshore.com/",
      "Lead the development of Back-end REST APIs using NEST JS and Designed database in MongoDB. Frontend in NUXT 3 and designing UI/UX",
      "Data analysis of issues data to discover useful insights in excel, python",
    ],
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1716199502/kpmg-logo-1_ut8xtt.png",
    title: "Data Analytics Consultant (Virtual Internship)",
    companyName: "KPMG",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199151/excel-logo_rlkcqd.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/4375050_logo_python_icon_a2olea.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199151/Tableau_a86vp7.png",
    ],
    startDate: "July 2021",
    endDate: "August 2021",
    bulletPoints: [
      "Data Quality Assesment using excel",
      "Data Insights by using Python",
      "Data Presentation by using Tableau",
    ],
  },
];

function WorkExperience({}: Props) {
  // const [screenSize, setScreenSize] = useState({
  //   width: typeof window !== "undefined" ? window.innerWidth : 0,
  //   height: typeof window !== "undefined" ? window.innerHeight : 0,
  // });
  // const [screenSize, setScreenSize] = useState({
  //   width: typeof window !== "undefined" ? window.innerWidth : 0,
  //   height: typeof window !== "undefined" ? window.innerHeight : 0,
  // });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 80;

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const cardWidth = scrollRef.current.offsetWidth;
    const newIndex =
      direction === "right"
        ? Math.min(activeIndex + 1, experiences.length - 1)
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
  // const onTouchMove = (e: React.TouchEvent) => {
  //   setTouchEnd(e.targetTouches[0].clientX);
  // };

  // const onTouchEnd = () => {
  //   if (!touchStart || !touchEnd) return;
  // const onTouchEnd = () => {
  //   if (!touchStart || !touchEnd) return;

  //   const distance = touchStart - touchEnd;
  //   const isSignificantSwipe = Math.abs(distance) > minSwipeDistance;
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
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      transition={{
        duration: 1.5,
      }}
      className="flex relative overflow-hidden flex-col h-screen md:h-auto text-left
      max-w-full px-4 sm:px-10 justify-evenly mx-auto items-center pt-24"
      className="flex relative overflow-hidden flex-col h-screen md:h-auto text-left
      max-w-full px-4 sm:px-10 justify-evenly mx-auto items-center pt-24"
    >
      <h3 className="absolute top-24 sm:top-28 uppercase tracking-[10px] sm:tracking-[20px] text-gray-500 text-xl sm:text-2xl">
      <h3 className="absolute top-24 sm:top-28 uppercase tracking-[10px] sm:tracking-[20px] text-gray-500 text-xl sm:text-2xl">
        Experience
      </h3>

      <div className="w-full flex flex-col items-center pt-24 sm:pt-32 md:pt-36 lg:pt-48 mb-10">
      <div className="w-full flex flex-col items-center pt-24 sm:pt-32 md:pt-36 lg:pt-48 mb-10">
        {/* Card container with snap scrolling */}
        <div
          ref={scrollRef}
          // onScroll={handleScrollEvent}
          // onScroll={handleScrollEvent}
          onTouchStart={onTouchStart}
          // onTouchMove={onTouchMove}
          // onTouchEnd={onTouchEnd}
          // // onTouchMove={onTouchMove}
          // // onTouchEnd={onTouchEnd}
          className="w-full flex overflow-x-hidden snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="min-w-full snap-center flex justify-center px-2 sm:px-5"
            >
              <ExperienceCard {...experience} />
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between w-full absolute px-6 top-1/2 pt-20">
          <button
            onClick={() => handleScroll("left")}
            disabled={activeIndex === 0}
            className={`bg-gray-800/50 hover:bg-gray-800/80 text-[#F7AB0A] p-2 rounded-full 
            transition-opacity ${
              activeIndex === 0 ? "opacity-30 cursor-not-allowed" : "opacity-70"
            }`}
            aria-label="Previous experience"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => handleScroll("right")}
            disabled={activeIndex === experiences.length - 1}
            className={`bg-gray-800/50 hover:bg-gray-800/80 text-[#F7AB0A] p-2 rounded-full 
            transition-opacity ${
              activeIndex === experiences.length - 1
                ? "opacity-30 cursor-not-allowed"
                : "opacity-70"
            }`}
            aria-label="Next experience"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Pagination indicators */}
        <div className="flex justify-center mt-4 sm:mt-6 space-x-2 sm:space-x-3">
          {experiences.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (scrollRef.current) {
                  const cardWidth = scrollRef.current.offsetWidth;
                  scrollRef.current.scrollTo({
                    left: index * cardWidth,
                    behavior: "smooth",
                  });
                  setActiveIndex(index);
                }
              }}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "bg-yellow-500 w-5 sm:w-6"
                  : "bg-gray-500 w-1.5 sm:w-2 hover:bg-gray-400"
              }`}
              aria-label={`Go to experience ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default WorkExperience;
