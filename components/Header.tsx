import { motion } from "framer-motion";
import React from "react";
import { SocialIcon } from "react-social-icons";

type Props = {};

function Header({}: Props) {
  return (
    <header
      className="sticky top-0 p-5 flex items-start justify-between max-w-7xl mx-auto z-20
    xl:items-center"
    >
      <motion.div
        initial={{
          x: -500,
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          x: 0,
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
        }}
        className="flex flex-row items-center"
      >
        <SocialIcon
          url="https://linkedin.com/saad-ilyas"
          fgColor="gray"
          bgColor="transparent"
        />
      </motion.div>
      <motion.div
        initial={{
          x: 500,
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          x: 0,
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
        }}
        className="flex flex-row items-center text-gray-300 cursor-pointer"
      >
        <a
          href="/assets/docs/Saad_Ilyas-Resume 03.2025.pdf" // Change this to the actual path of your resume
          download="Saad_Ilyas_Resume.pdf"
          className="flex items-center space-x-2 cursor-pointer"
        >
          {/* <SocialIcon
            className="cursor-pointer"
            network="share" // No direct 'download' network, so using 'share' as an alternative
            fgColor="gray"
            bgColor="transparent"
          /> */}
          <p className="uppercase hidden md:inline-flex text-sm text-gray-400">
            Download Resume
          </p>
        </a>
        <SocialIcon
          className="cursor-pointer"
          network="email"
          fgColor="gray"
          bgColor="transparent"
          url="mailto:saadilyas2060@gmail.com"
        />
        <p className="uppercase hidden md:inline-flex text-sm text-gray-400">
          Get in Touch
        </p>
      </motion.div>
    </header>
  );
}

export default Header;
