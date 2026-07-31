"use client";

import { motion } from "framer-motion";
import { Briefcase, Users } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

const experience = [
  {
    title: "Software Development Intern",
    company: "Bluestock Fintech Pvt. Ltd.",
    duration: "Jan 2026 – March 2026",
    icon: <Briefcase className="h-6 w-6 text-blue-400" />,
    points: [
      "Developed backend functionality using Python for handling business logic and user requests.",
      "Optimized SQL queries and improved database performance by reducing query response time.",
      "Collaborated with the development team to debug issues and deliver features on schedule."
    ]
  },
  {
    title: "Outreach Head",
    company: "Vriksh NGO, VIT Vellore",
    duration: "Jan 2024 – Dec 2024",
    icon: <Users className="h-6 w-6 text-emerald-400" />,
    points: [
      "Led outreach initiatives with schools, colleges and NGOs.",
      "Built partnerships for environmental campaigns and tree plantation drives.",
      "Coordinated volunteers and community engagement activities."
    ]
  }
];

export default function Experience() {
  return (
    <SectionWrapper>
    <section
      id="experience"
      className="bg-transparent py-28 px-6"
    >
      <div className="mx-auto max-w-6xl">

        <p className="text-blue-500 uppercase tracking-[5px] font-semibold">
          Experience
        </p>

        <h2 className="mt-4 text-5xl font-bold text-white">
          Professional Journey
        </h2>

        <div className="mt-20 space-y-10">

          {experience.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-white/10 p-3">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="text-blue-400">
                    {item.company}
                  </p>

                  <p className="text-zinc-500 text-sm">
                    {item.duration}
                  </p>
                </div>

              </div>

              <ul className="mt-8 space-y-3">

                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-zinc-400"
                  >
                    <span className="text-blue-400">•</span>
                    {point}
                  </li>
                ))}

              </ul>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
    </SectionWrapper>
  );
}