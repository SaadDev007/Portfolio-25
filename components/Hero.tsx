import Link from "next/link";
import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import BackgroundCircles from "./BackgroundCircles";

type Props = {};

function Hero({}: Props) {
  const [text] = useTypewriter({
    words: [
      "Hi, The Name's Saad.",
      "Guy-who-loves-Gaming.tsx",
      "<ButLovesToCodeMore />",
    ],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <div className="h-screen flex flex-col items-center justify-center text-center overflow-hidden relative ">
      <BackgroundCircles />

      <div className="z-20 flex flex-col items-center space-y-5 sm:space-y-6 md:space-y-8">
        <img
          className="rounded-full h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36 object-cover 
                   border-2 border-gray-700 shadow-lg"
          src="https://res.cloudinary.com/diktwoawx/image/upload/v1716197226/linkedinPFP_bs49bq.jpg"
          alt="Profile picture"
        />

        <div className="flex flex-col items-center space-y-3 sm:space-y-4">
          <p className="text-xs sm:text-sm md:text-base uppercase text-gray-500 tracking-[10px] sm:tracking-[15px]">
            Software Engineer
          </p>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold px-4 sm:px-8 md:px-10 leading-tight text-center sm:text-left">
            <span className="mr-1 sm:mr-2 md:mr-3">{text}</span>
            <Cursor cursorColor="#F7AB0A" />
          </h1>

          <div className="flex flex-wrap justify-center items-center pt-4 sm:pt-6 md:pt-8 gap-2 sm:gap-3 md:gap-4">
            <Link href="#about">
              <button className="heroButton">About</button>
            </Link>

            <Link href="#experience">
              <button className="heroButton">Experience</button>
            </Link>
            <Link href="#certifications">
              <button className="heroButton">Certifications</button>
            </Link>

            <Link href="#skills">
              <button className="heroButton">Skills</button>
            </Link>

            {/* <Link href="#projects">
              <button className="heroButton">Projects</button>
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
