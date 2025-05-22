import React from "react";
import { motion } from "framer-motion";

type Props = {
  logo: string;
  title: string;
  image: string;
  certUrl: string;
};

function CertificateCard({ logo, title, image, certUrl }: Props) {
  return (
    <article
      className="flex flex-col rounded-lg items-center space-y-5 flex-shrink-0
      w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl
      snap-center bg-[#292929] p-4 md:p-6 lg:p-8
      opacity-100 transition-all duration-300 hover:opacity-90 hover:bg-[#313131]
      overflow-hidden shadow-lg"
    >
      <motion.img
        initial={{
          y: -50,
          opacity: 0,
        }}
        transition={{
          duration: 1,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full 
        object-cover object-center border-2 border-gray-700 shadow-md"
        src={logo}
        alt={`${title} logo`}
      />

      <div className="w-full px-2 sm:px-4 md:px-6">
        <h4 className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-light text-center mb-4">
          {title}
        </h4>

        {image && (
          <div className="flex justify-center my-2 sm:my-3 w-full overflow-hidden">
            <img
              className="w-full max-w-full object-contain rounded-md shadow-md"
              style={{ maxHeight: "240px" }}
              src={image}
              alt={`${title} certificate`}
            />
          </div>
        )}

        <div className="flex justify-center mt-4">
          <a
            href={certUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black text-xs sm:text-sm text-center block mx-auto py-1.5 px-3 mt-2 
            rounded-xl bg-yellow-500 hover:bg-yellow-400 transition-colors duration-300
            w-28 sm:w-32 font-medium"
          >
            View Certificate
          </a>
        </div>
      </div>
    </article>
  );
}

export default CertificateCard;
