"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

export default function Education() {
  return (
    <SectionWrapper>
    <section id="education" className="bg-transparent py-28 px-6">
      <div className="mx-auto max-w-6xl">

        <p className="text-blue-500 uppercase tracking-[5px] font-semibold">
          Education
        </p>

        <h2 className="mt-4 text-5xl font-bold text-white">
          Academic Journey
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >
          <div className="flex items-start gap-5">
            <div className="rounded-xl bg-blue-500/10 p-4">
              <GraduationCap className="h-8 w-8 text-blue-400" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">
                B.Tech in Computer Science & Engineering
              </h3>

              <p className="mt-2 text-blue-400">
                Vellore Institute of Technology (VIT), Vellore
              </p>

              <p className="mt-2 text-zinc-400">
                2022 – 2026
              </p>

              <div className="mt-6 inline-flex rounded-full bg-blue-500/10 px-5 py-2 text-blue-400 font-medium">
                CGPA: 7.74 / 10
              </div>

              <p className="mt-6 text-zinc-400 leading-7">
                Focused on Software Development, Data Structures &
                Algorithms, Object-Oriented Programming, Database
                Management Systems, Operating Systems and Artificial
                Intelligence while building real-world full-stack and AI
                projects.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
    </SectionWrapper>
  );
}