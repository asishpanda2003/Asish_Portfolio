import React from "react";
import { FaHtml5 } from "react-icons/fa";
import { BiSolidFileCss } from "react-icons/bi";
import { RiNodejsLine } from "react-icons/ri";
import { SiMongodb, SiSpringboot } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { AiOutlineJavaScript } from "react-icons/ai";
import { SiNextdotjs } from "react-icons/si";
import { SiMysql } from "react-icons/si";
import { IoLogoFirebase } from "react-icons/io5";

const icons = [
  <FaJava className="text-7xl text-yellow-400" />,
  <SiSpringboot className="text-7xl text-green-500" />,
  <FaHtml5 className="text-7xl text-orange-500" />,
  <BiSolidFileCss className="text-7xl text-blue-500" />,
  <AiOutlineJavaScript className="text-7xl text-yellow-300" />,
  <RiNodejsLine className="text-7xl text-green-400" />,
  <SiMongodb className="text-7xl text-green-700" />,
  <SiExpress className="text-7xl text-gray-300" />,
  <SiNextdotjs className="text-7xl text-white" />,
  <IoLogoFirebase className="text-7xl text-yellow-400" />,
  <SiMysql className="text-7xl text-blue-400" />,
];

const Tech = () => {
  return (
    <div className="border-b border-neutral-800 pb-24">
      <h1 className="my-20 text-center text-4xl">Technologies</h1>

      {/* Infinite marquee container */}
      <div className="marquee-container py-4">

        {/* Infinite track (duplicate icons for seamless looping) */}
        <div className="marquee-track">

          {/* 1️⃣ Original icons */}
          {icons.map((icon, index) => (
            <div
              key={index}
              className="rounded-2xl border-4 border-neutral-800 p-4 inline-block"
            >
              {icon}
            </div>
          ))}

          {/* 2️⃣ Duplicate icons for infinite scroll */}
          {icons.map((icon, index) => (
            <div
              key={`dup-${index}`}
              className="rounded-2xl border-4 border-neutral-800 p-4 inline-block"
            >
              {icon}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Tech;