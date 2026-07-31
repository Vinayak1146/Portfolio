"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPostman,
} from "react-icons/si";

const skills = [
  {
    title: "Languages",
    color: "text-orange-400",
    items: [
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <FaPython /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "SQL", icon: <SiMysql /> },
    ],
  },
  {
    title: "Frontend",
    color: "text-sky-400",
    items: [
      { name: "React", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
    ],
  },
  {
    title: "Backend",
    color: "text-green-400",
    items: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },
  {
    title: "Tools",
    color: "text-purple-400",
    items: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      
    ],
  },
];

export default function Skills() {
  return (
    <SectionWrapper>
    <section
      id="skills"
      className="bg-transparent py-28 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <p className="text-blue-500 font-semibold tracking-[5px] uppercase">
          Skills
        </p>

        <h2 className="mt-4 text-5xl font-bold text-white">
          Technologies I Work With
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          {skills.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <h3
                className={`mb-8 text-2xl font-bold ${category.color}`}
              >
                {category.title}
              </h3>

              <div className="grid grid-cols-2 gap-5">

                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-4 rounded-xl bg-white/5 p-4 transition hover:scale-105 hover:bg-white/10"
                  >
                    <span className="text-3xl">
                      {skill.icon}
                    </span>

                    <span className="text-zinc-300">
                      {skill.name}
                    </span>
                  </div>
                ))}

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
    </SectionWrapper>
  );
}