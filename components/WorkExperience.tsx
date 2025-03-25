import React from "react";
import { motion } from "framer-motion";
import ExperienceCard from "./ExperienceCard";

type Props = {};
const experiences = [
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1721882464/CNNC_logo_hkxagd.jpg",
    title: "Software Engineer",
    companyName: "CNNC",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1733387787/Power-BI-Logo_ubgrax.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198828/1012818_code_development_logo_nodejs_icon_ri4ljq.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1174949_js_react_js_logo_react_react_native_icon_lfq0wi.png",
    ],
    startDate: "July, 2024",
    endDate: "Present",
    bulletPoints: [
      "Contributed to the development and enhancement of an in-house ERP system",
      "Conducted comprehensive data analysis to derive actionable insights, improving the WANO performance index for nuclear plants using Python and Power BI",
      "Assisted in the implementation of the NIST Cybersecurity Framework to ensure robust security measures and compliance",
      "Provided technical guidance and mentorship to junior team members, fostering a  culture of continuous learning and growth",
    ],
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1716199299/iNetic_c7k2dx.jpg",
    title: "Full Stack Developer",
    companyName: "Iterranetic",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1670028861/Portfolio%202022/pngegg_zwovzz.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1006880_coding_development_js_laravel_logo_icon_dkusch.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/1174949_js_react_js_logo_react_react_native_icon_lfq0wi.png",
    ],
    startDate: "November 2023",
    endDate: "Present",
    bulletPoints: [
      "Developed full stack food delivery application for Saudi based client using Laravel and MySQL",
      "Developed analytics dashboard for sales and orders data",
      "Developing Frontend Code Review CRM in MERN stack",
    ],
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1716199299/ns-logo1_tazoez.jpg",
    title: "Full Stack Developer",
    companyName: "Netshore",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198930/nestjs.256x255_pcfztf.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199019/pngwing.com_ipftr0.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716200161/pngwing.com_2_u8zhq3.png",
    ],
    startDate: "February 2023",
    endDate: "November 2023",
    bulletPoints: [
      "Developed FixSirat Web application from scratch: https://fixsirat.netshore.com/",
      "Lead the development of Back-end REST APIs using NEST JS and Designed database in MongoDB. Frontend in NUXT 3 and designing UI/UX",
      "Provided technical guidance and mentorship to junior team members, fostering a culture of continuous learning and growth",
      "Data analysis of issues data to discover useful insights in excel, python",
    ],
  },
  {
    logo: "https://res.cloudinary.com/diktwoawx/image/upload/v1716199502/kpmg-logo-1_ut8xtt.png",
    title: "Data Analytics Consultant (Virtual Internship)",
    companyName: "KPMG",
    logos: [
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199151/excel-logo_rlkcqd.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716198827/4375050_logo_python_icon_a2olea.png",
      "https://res.cloudinary.com/diktwoawx/image/upload/v1716199151/Tableau_a86vp7.png",
    ],
    startDate: "July 2021",
    endDate: "August 2021",
    bulletPoints: [
      "Data Quality Assesment using excel",
      "Data Insights by using Python",
      "Data Presentation by using Tableau",
    ],
  },
];

function WorkExperience({}: Props) {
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
      className="flex space-y-7 relative overflow-hidden flex-col h-screen text-left md:flex-row
    max-w-full px-10 justify-evenly mx-auto items-center lg:flex-row"
    >
      <h3 className="mb-24 absolute top-24 bottom-10 uppercase tracking-[20px] text-gray-500 text-2xl ">
        Experience
      </h3>
      <div className="mt-24 w-full flex space-x-5 overflow-x-scroll p-5 lg:p-1 xl:p-1 snap-x snap-mandatory">
        {experiences.map((experience, index) => (
          <ExperienceCard key={index} {...experience} />
        ))}
      </div>
    </motion.div>
  );
}

export default WorkExperience;
