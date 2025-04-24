import React from "react";
import { motion } from "framer-motion";

type Props = {
  logo: string;
  title: string;
  companyName: string;
  logos: string[];
  startDate: string;
  endDate: string;
  bulletPoints: string[];
};

function ExperienceCard({
  logo,
  title,
  companyName,
  logos,
  startDate,
  endDate,
  bulletPoints,
}: Props) {
  return (
    <article
      className="flex flex-col rounded-lg items-center space-y-6 flex-shrink-0
      w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl
      snap-center bg-[#292929] p-6 md:p-6 lg:p-8
      opacity-100 transition-all duration-300 hover:bg-[#313131]
      overflow-hidden shadow-lg mb-8"
    >
      <motion.img
        initial={{
          y: -50,
          opacity: 0,
        }}
        transition={{
          duration: 1,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        className="w-16 h-16 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full 
        object-cover object-center border-2 border-gray-700 shadow-md"
        src={logo}
        alt={`${companyName} logo`}
      />

      <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8">
        <h4 className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-light text-center">
          {title}
        </h4>
        <p className="font-bold text-base md:text-lg lg:text-xl xl:text-2xl text-center text-gray-200">
          {companyName}
        </p>

        <div className="flex justify-center space-x-3 my-3">
          {logos.map((logo, index) => (
            <motion.img
              key={index}
              whileHover={{ scale: 1.1 }}
              className="h-10 w-10 md:h-10 md:w-10 rounded-full bg-gray-800 p-1"
              src={logo}
              alt={`Technology logo ${index + 1}`}
            />
          ))}
        </div>

        <p className="uppercase py-2 md:py-3 text-gray-400 text-sm md:text-base lg:text-lg text-center">
          {startDate} - {endDate}
        </p>

        <ul
          className="w-full list-none ml-2 pr-2 space-y-2 sm:space-y-2.5 md:space-y-3
             text-sm sm:text-sm md:text-base lg:text-lg text-gray-300
             h-36 sm:max-h-44 md:max-h-full lg:max-h-full overflow-y-scroll
             scrollbar-thin scrollbar-track-orange-400 scrollbar-thumb-orange-500"
        >
          {bulletPoints.map((point, index) => (
            <li
              key={index}
              className="w-full text-gray-300 relative pl-4 flex items-start text-justify"
            >
              <span className="absolute left-0 top-[0.50em] h-1.5 w-1.5 rounded-full bg-white"></span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ExperienceCard;
