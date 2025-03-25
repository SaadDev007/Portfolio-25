import Link from "next/link";
import React from "react";
import { Typewriter, useTypewriter, Cursor } from "react-simple-typewriter";
import BackgroundCircles from "./BackgroundCircles";

type Props = {};

function Hero({}: Props) {
  const [text, count] = useTypewriter({
    words: [
      "Hi, The Name's Saad.",
      "Guy-who-loves-Cookiyan.tsx.",
      "<ButLovesToCodeMore />",
    ],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <div className="h-screen flex flex-col space-y-8 items-center justify-center text-center overflow-hidden">
      <BackgroundCircles />
      <img
        className="relative rounded-full h-32 w-32 mx-auto object-cover"
        src="https://res.cloudinary.com/diktwoawx/image/upload/v1716197226/linkedinPFP_bs49bq.jpg"
        alt=""
      />
      <div className="z-20">
        <p className="text-xs uppercase text-gray-500 pb-2 tracking-[15px] md:text-sm">
          Software Engineer
        </p>
        <h1 className="text-4xl lg:text-6xl font-semibold px-10">
          <span className="mr-3">{text}</span>
          <Cursor cursorColor="#F7AB0A" />
        </h1>
        <div className="flex justify-center items-center pt-5 text-xs md:text-sm">
          <Link href="#about">
            <button className="heroButton">About</button>
          </Link>

          <Link href="#experience">
            <button className="heroButton">Experience</button>
          </Link>

          <Link href="#skills">
            <button className="heroButton">Skills</button>
          </Link>

          {/* <Link href="#projects">
            <button className="heroButton">Projects </button>
          </Link> */}
        </div>
      </div>
    </div>
  );
}

export default Hero;
