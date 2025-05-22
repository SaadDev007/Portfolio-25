import { motion } from "framer-motion";
import React from "react";
import Skill from "./Skill";

type Props = {};
const skills = [
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198930/nestjs.256x255_pcfztf.png",
    progress: 90,
    title: "NestJs",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1174949_js_react_js_logo_react_react_native_icon_lfq0wi.png",
    progress: 90,
    title: "React",
    directionLeft: false,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1742931227/next-js-logo-png_seeklogo-321806_hrlndx.png",
    progress: 90,
    title: "Next.js",
    directionLeft: false,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716200161/pngwing.com_2_u8zhq3.png",
    progress: 90,
    title: "MongoDB",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198828/1012818_code_development_logo_nodejs_icon_ri4ljq.png",
    progress: 90,
    title: "Node.js",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1742931381/express-js-logo-png_seeklogo-339850_xue95b.png",
    progress: 90,
    title: "Express.js",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198826/1012821_code_development_logo_mysql_icon_mffg9e.png",
    progress: 80,
    title: "MySQL",
    directionLeft: false,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/4375050_logo_python_icon_a2olea.png",
    progress: 85,
    title: "Python",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1670028861/Portfolio%202022/pngegg_zwovzz.png",
    progress: 90,
    title: "Javascript",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1006880_coding_development_js_laravel_logo_icon_dkusch.png",
    progress: 80,
    title: "Laravel",
    directionLeft: false,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199019/pngwing.com_ipftr0.png",
    progress: 80,
    title: "Vue.js",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/9055848_bxl_django_icon_sij6qw.png",
    progress: 80,
    title: "Django",
    directionLeft: false,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1733387787/Power-BI-Logo_ubgrax.png",
    progress: 80,
    title: "Power BI",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199151/excel-logo_rlkcqd.png",
    progress: 90,
    title: "Excel",
    directionLeft: true,
  },
];

export default function Skills({}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative flex h-screen flex-col items-center justify-center px-5 mx-auto pt-pt-24"
    >
      <h3 className="absolute top-20 sm:top-24 uppercase tracking-[10px] sm:tracking-[20px] text-gray-500 text-xl sm:text-2xl ">
        Skills
      </h3>

      <h3 className="text-center w-full absolute top-36 uppercase tracking-[3px] text-gray-500 text-xs sm:text-sm mb-8">
        <span className="hidden sm:inline">
          Hover over a skill for current proficiency
        </span>
        <span className="inline sm:hidden">
          Tap on a skill for current proficiency
        </span>
      </h3>

      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3 sm:gap-4 md:gap-5 mt-24">
        {skills.map((skill, index) => (
          <Skill key={index} {...skill} />
        ))}
      </div>
    </motion.div>
  );
}
