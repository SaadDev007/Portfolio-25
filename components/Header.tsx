import { motion } from "framer-motion";
import React from "react";
import { SocialIcon } from "react-social-icons";
import DownloadIcon from "@mui/icons-material/Download";
import ThemeToggle from "./toggleTheme";

type Props = {};

function Header({}: Props) {
  return (
    <header
      className="top-0 p-5 flex items-start justify-between max-w-7xl mx-auto z-20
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
          url="https://www.linkedin.com/in/saad-ilyas-software-engineer/"
          fgColor="gray"
          bgColor="transparent"
          target="_blank"
        />
        <SocialIcon
          className="cursor-pointer"
          network="email"
          fgColor="gray"
          bgColor="transparent"
          url="mailto:saadilyas630@gmail.com"
        />
        {/* <p className="uppercase hidden md:inline-flex text-sm text-gray-400">
          Get in Touch
        </p> */}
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
          href="/assets/docs/Saad_Ilyas-Resume 04.2025.pdf"
          download="Saad_Ilyas_Resume.pdf"
          className="flex items-center space-x-2 text-gray-300 hover:text-white transition-all duration-200"
        >
          {/* Icon for mobile
          <span className="md:hidden">
            <DownloadIcon fontSize="medium" />
          </span> */}

          {/* Button-like text for desktop */}
          <span className="inline-flex items-center bg-gray-800 px-4 py-2 mt-1 rounded-md text-sm hover:bg-gray-700 transition-all duration-200 font-medium">
            Resume
          </span>
        </a>
      </motion.div>
    </header>
  );
}

export default Header;
