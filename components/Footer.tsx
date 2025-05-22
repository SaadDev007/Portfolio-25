import Link from "next/link";
import React from "react";
import { SocialIcon } from "react-social-icons";

function Footer() {
  return (
    <footer className="bg-[rgb(36,36,36)] border-t border-[#333333] text-white px-10 h-[160px] flex flex-col pt-5 pb-6">
      <div className="flex flex-row items-center justify-center ">
        <SocialIcon
          className="cursor-pointer"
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
      </div>
      <div className="text-sm text-gray-400 text-center">
        © 2025 Saad Ilyas Portfolio, Inc. All rights reserved.
      </div>
      <div className="text-sm text-gray-400 text-center">
        Made with NextJs & Tailwind.
      </div>
    </footer>
  );
}

export default Footer;
