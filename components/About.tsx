import React from "react";
import { motion } from "framer-motion";

type Props = {};

function About({}: Props) {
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
      className="flex flex-col relative h-screen text-center md:text-left md:flex-row
    max-w-7xl px-10 justify-evenly mx-auto items-center"
    >
      <div className="md:absolute top-24 md:top-auto md:bottom-10 uppercase tracking-[20px] text-gray-500 text-2xl lg:h-[800px] sm:top-2 h-24 bottom-18">
        About
      </div>
      <br />
      <motion.img
        initial={{
          x: -200,
          opacity: 0,
        }}
        transition={{
          duration: 1.2,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{
          once: true,
        }}
        src="https://res.cloudinary.com/diktwoawx/image/upload/v1716197226/linkedinPFP_bs49bq.jpg"
        className="mb-20 md:mb-0 flex-shrink-0 w-56 h-56 rounded-full object-cover
        md:rounded-lg md:w-64 md:h-95 xl:w-[400px] xl:h-[500px] top-20"
      />
      <br />
      <div className="space-y-10 px-0 md:px-10">
        <h4 className="text-4xl font-semibold">
          Here is a{" "}
          <span className="underline decoration-[#F7AB0A]">little</span>{" "}
          background
        </h4>
        <p className="text-base">
          With a bachelor's degree in computer science from COMSATS University
          Islamabad, I have developed a strong foundation in web and data
          technologies. I have acquired proficiency in frameworks like NestJs,
          VueJs, ReactJs, Laravel, and Django, as well as packages like pandas,
          NumPy, matplotlib, seaborn, beautiful soup, and tableau. I have
          contributed to multiple projects that involved designing, developing,
          testing, and deploying web applications using JavaScript, Python, php
          and TypeScript. I have also leveraged my data science skills to
          perform data analysis, visualization, and reporting for various
          clients and stakeholders. I'm passionate about learning new tools and
          languages that can enhance my development capabilities. I stay updated
          with the latest industry trends and best practices, and I'm always
          eager to explore new challenges and opportunities. I believe in the
          power of collaboration and innovation, and I'm driven by the goal of
          creating meaningful impact through technology.
        </p>
      </div>
    </motion.div>
  );
}

export default About;
