import React from "react";
import { motion } from "framer-motion";

type Props = {
  _type: string;
  image: string;
  progress: number;
  title: string;
  directionLeft?: boolean;
};

export default function Skill({
  _type,
  image,
  progress,
  title,
  directionLeft,
}: Props) {
  return (
    <div className="group relative flex cursor-pointer items-center justify-center">
      <motion.img
        initial={{ x: directionLeft ? -50 : 50, opacity: 0 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="rounded-full border-2 border-gray-700 object-cover 
          w-16 h-16 sm:w-16 sm:h-16 md:w-20 md:h-20 xl:w-24 xl:h-24
          filter group-hover:grayscale transition duration-300 ease-in-out"
        src={image}
        alt={title}
      />

      <div
        className="absolute opacity-0 group-hover:opacity-90 transition duration-300 ease-in-out 
        group-hover:bg-gray-300 rounded-full z-0
        w-16 h-16 sm:w-16 sm:h-16 md:w-20 md:h-20 xl:w-24 xl:h-24"
      >
        <div className="flex flex-col items-center justify-center h-full">
          <p className="text-base sm:text-lg md:text-2xl font-bold text-black opacity-100">
            {progress}%
          </p>
          <p className="text-[10px] sm:text-xs md:text-sm font-semibold text-black opacity-100 px-1 truncate max-w-full">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}
