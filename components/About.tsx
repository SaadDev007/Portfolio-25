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
        text-center md:text-left max-w-7xl mx-auto md:flex-row justify-evenly pt-28 sm:pt-36 lg:pt-44"
    >
      <h3 className="absolute top-20 sm:top-24 uppercase tracking-[10px] sm:tracking-[20px] text-gray-500 text-xl sm:text-2xl">
        About
      </h3>

      <div className="flex flex-col md:flex-row items-center justify-center mt-8 md:mt-0 space-y-8 md:space-y-0 md:space-x-10 gap-6 ">
        <motion.img
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          src="https://res.cloudinary.com/diktwoawx/image/upload/v1716197226/linkedinPFP_bs49bq.jpg"
          className="flex-shrink-0 w-40 h-40 rounded-full object-cover 
                   sm:w-56 sm:h-56 md:w-64 md:h-64 md:rounded-lg lg:w-80 lg:h-80 xl:w-96 xl:h-96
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

          <div className="text-justify text-sm md:text-xl space-y-2 text-gray-300 max-h-72 sm:max-h-72 md:max-h-96 overflow-y-visible px-1">
            Result driven Full-Stack Developer with 2+ years of experience
            specializing in the MERN stack and building scalable web
            applications. Currently focused on full-stack development for a
            critical procurement ERP system. Proven ability to lead back-end
            development, designing and testing robust REST APIs using
            technologies like Nest.js and FastAPI. I bring strong database
            proficiency (MongoDB, PostgreSQL, MySQL) and extensive experience
            with modern frameworks like NEXT.js. I also leverage skills in
            Python, Power BI, and Tableau for comprehensive data analysis, and
            have successfully integrated AI/ML concepts, including developing an
            AI-first food recommendation engine powered by vector embeddings ,
            multi-LLM architecture and langchain. Committed to writing
            efficient, testable code and solving complex technical challenges
            across the full web stack. Outside of work, I enjoy gaming, watching
            sports and doing fitness activities. Let’s connect!
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
