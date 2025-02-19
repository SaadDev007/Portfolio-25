import { motion } from "framer-motion";
import React from "react";
import Skill from "./Skill";

type Props = {};
const skills = [
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198930/nestjs.256x255_pcfztf.png",
    progress: 100,
    title: "JavaScript",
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
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716200161/pngwing.com_2_u8zhq3.png",
    progress: 90,
    title: "CSS",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198828/1012818_code_development_logo_nodejs_icon_ri4ljq.png",
    progress: 100,
    title: "JavaScript",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198826/1012821_code_development_logo_mysql_icon_mffg9e.png",
    progress: 80,
    title: "React",
    directionLeft: false,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/4375050_logo_python_icon_a2olea.png",
    progress: 90,
    title: "CSS",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1670028861/Portfolio%202022/pngegg_zwovzz.png",
    progress: 100,
    title: "JavaScript",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1006880_coding_development_js_laravel_logo_icon_dkusch.png",
    progress: 80,
    title: "React",
    directionLeft: false,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199019/pngwing.com_ipftr0.png",
    progress: 80,
    title: "CSS",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199151/excel-logo_rlkcqd.png",
    progress: 100,
    title: "JavaScript",
    directionLeft: true,
  },
  {
    _type: "string",
    image:
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/9055848_bxl_django_icon_sij6qw.png",
    progress: 80,
    title: "React",
    directionLeft: false,
  },
];
export default function Skills({}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="h-screen flex relative flex-col text-center md:text-left xl:flex-row max-w-[2000px] xl:px-10 min-h-screen justify-center xl:space-y-0 mx-auto items-center "
    >
      <h3 className="absolute top-20 md:top-24 uppercase tracking-[20px] text-gray-500 text-xl md:text-2xl">
        Skills
      </h3>
      <h3 className="absolute top-32 md:top-36 uppercase tracking-[3px] text-gray-500 text-sm">
        Hover over a skill for current proficiency
      </h3>

      <div className="grid grid-cols-4 gap-4 md:gap-5">
        {skills.map((skill, index) => (
          <Skill key={index} {...skill} />
        ))}
      </div>
    </motion.div>
  );
}
