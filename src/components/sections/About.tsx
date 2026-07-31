"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award, Code2 } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";


const stats = [
  {
    icon: <Code2 className="h-8 w-8 text-blue-400" />,
    value: "10+",
    label: "Technologies",
  },
  {
    icon: <Briefcase className="h-8 w-8 text-violet-400" />,
    value: "2",
    label: "Major Projects",
  },
  {
    icon: <Award className="h-8 w-8 text-emerald-400" />,
    value: "3",
    label: "Certifications",
  },
  {
    icon: <GraduationCap className="h-8 w-8 text-orange-400" />,
    value: "2026",
    label: "Graduation",
  },
];

export default function About() {
  return (
    <SectionWrapper>
    <section
      id="about"
      className="bg-transparent py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            About Me
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Passionate About Building
            <span className="text-blue-400"> Modern Software.</span>
          </h2>

          <p className="mt-8 max-w-4xl text-lg leading-9 text-zinc-400">
            I'm <span className="font-semibold text-white">Vinayak Annasaheb Peharkar</span>,
            a final-year B.Tech Computer Science student at
            <span className="font-semibold text-white"> VIT Vellore</span>.
            I enjoy developing scalable full-stack web applications and
            AI-powered products that solve real-world problems.
          </p>

          <p className="mt-6 max-w-4xl text-lg leading-9 text-zinc-400">
            During my internship at
            <span className="font-semibold text-white">
              {" "}Bluestock Fintech Pvt. Ltd.
            </span>
            , I worked on backend development using Python and SQL while
            improving application performance through optimized queries and
            efficient data validation.
          </p>

          <p className="mt-6 max-w-4xl text-lg leading-9 text-zinc-400">
            I love working with Java, React, Next.js, Node.js and modern AI
            technologies. My goal is to build impactful software while
            continuously learning and growing as a Software Engineer.
          </p>

        </motion.div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/5 bg-zinc-900/40 p-8 backdrop-blur-2xl shadow-lg shadow-black/30"
            >
              {item.icon}

              <h3 className="mt-6 text-4xl font-bold">
                {item.value}
              </h3>

              <p className="mt-2 text-zinc-400">
                {item.label}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
    </SectionWrapper>
  );
}