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
      className="mt-36 flex flex-col rounded-lg items-center space-y-7 flex-shrink-0
    w-[500px] lg:w-[600px] lg:h-[550px] xl:w-[700px] xl:h-[550px] snap-center bg-[#292929] p-0 hover:opacity-100
    opacity-40 cursor-pointer transition-opacity duration-200 overflow-hidden"
    >
      <motion.img
        initial={{
          y: -100,
          opacity: 0,
        }}
        transition={{
          duration: 1.2,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        className="w-32 h-32 rounded-full xl:w-[150px] xl:h-[150px] object-cover object-center"
        src={logo}
      />
      <div className="px-0 md:px-10 lg:px-0 xl:px-10">
        <h4 className="lg:text-xl xl:text-4xl font-light">{title}</h4>
        <p className="font-bold lg:text-xl xl:text-2xl ml-1">{companyName}</p>
        <div className="flex space-x-2 my-2">
          {logos.map((logo, index) => (
            <img
              key={index}
              className="h-10 w-10 rounded-full"
              src={logo}
              alt={`logo-${index}`}
            />
          ))}
        </div>
        <p className="uppercase py-5 text-gray-300 lg:text-base xl:text-lg">
          {startDate} - {endDate}
        </p>
        <ul
          className="list-disc space-y-4 ml-5 lg:text-sm xl:text-base 
        max-h-24 overflow-y-scroll scrollbar-thin scrollbar-track-black scrollbar-thumb-[#F7AB0A]/80"
        >
          {bulletPoints.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ExperienceCard;
