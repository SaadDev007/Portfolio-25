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

      <div className="flex flex-col md:flex-row items-center justify-center mt-36 md:mt-0 space-y-8 md:space-y-0 md:space-x-10">
        <motion.img
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          src="https://res.cloudinary.com/diktwoawx/image/upload/v1716197226/linkedinPFP_bs49bq.jpg"
          className="flex-shrink-0 w-48 h-48 rounded-full object-cover 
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

          <div
            className="text-sm sm:text-base space-y-3 text-gray-300 max-h-56 sm:max-h-64 md:max-h-96 overflow-y-auto pr-2
                         scrollbar-thin scrollbar-track-gray-800 scrollbar-thumb-gray-400"
          >
            <p>
              I have built a solid foundation in web development and data
              technologies. My technical expertise spans modern frameworks such
              as NestJS, Nuxt3, ReactJS, Laravel, and Django. Additionally, I am
              proficient in data-focused tools and libraries, including pandas,
              NumPy, matplotlib, seaborn, Beautiful Soup, Tableau and Power BI.
            </p>

            <p>
              I have contributed to diverse projects, designing and developing
              dynamic web applications using JavaScript, Python, PHP, and
              TypeScript. Leveraging my data science skills, I've delivered
              actionable insights through analysis, visualization, and
              reporting, meeting the unique needs of clients and stakeholders.
            </p>

            <p>
              I am deeply passionate about staying at the forefront of
              technology. Whether mastering new tools, adopting cutting-edge
              practices, or solving complex challenges, I am driven by a
              commitment to personal growth and impactful innovation.
              Collaboration, creativity, and curiosity are at the heart of my
              approach to work, and I strive to deliver meaningful solutions
              that make a difference. Let's connect to share ideas, collaborate,
              or explore exciting opportunities in technology!
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default About;
