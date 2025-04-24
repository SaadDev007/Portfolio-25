import React from "react";
import { motion } from "framer-motion";

type Props = {};

function About({}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative flex h-screen flex-col items-center px-4 sm:px-8 md:px-10 
        text-center md:text-left max-w-7xl mx-auto md:flex-row justify-evenly"
    >
      <h3 className="absolute top-20 sm:top-24 uppercase tracking-[10px] sm:tracking-[20px] text-gray-500 text-xl sm:text-2xl">
        About
      </h3>

      <div className="flex flex-col md:flex-row items-center justify-center md:mt-0 space-y-8 md:space-y-0 md:space-x-10">
        <motion.img
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          src="https://res.cloudinary.com/diktwoawx/image/upload/v1716197226/linkedinPFP_bs49bq.jpg"
          className="flex-shrink-0 w-36 h-36 rounded-full object-cover 
                   md:w-64 md:h-64 md:rounded-lg lg:w-70 lg:h-70 xl:w-96 xl:h-96
                   shadow-lg border border-gray-700"
          alt="Profile picture"
        />

        <div className="space-y-4 md:space-y-6 px-0 sm:px-4 md:px-8 max-w-2xl">
          <h4 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            Here is a{" "}
            <span className="underline decoration-[#F7AB0A] decoration-2 underline-offset-2">
              little
            </span>{" "}
            background
          </h4>

          <div
            className="text-justify text-sm md:text-xl space-y-2 text-gray-300 max-h-60 sm:max-h-64 md:max-h-96 overflow-y-auto pr-2
                         scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-gray-400"
          >
            <p>
              I'm a web and data technologist with hands-on experience in
              frameworks like NestJS, NextJS, ReactJS, Laravel, and Django. I
              work fluently with tools like pandas, NumPy, matplotlib, seaborn,
              Beautiful Soup, Tableau, and Power BI. I’ve built full-stack apps
              using JavaScript, Python, PHP, and TypeScript, SQL, MongoDB and
              delivered insights through data analysis and visualization. I'm
              familiar with AWS services and also have experience in
              implementing NIST standards for secure and scalable solutions.
              Outside of work, I enjoy gaming, watching sports and doing fitness
              activities. Let’s connect!
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
