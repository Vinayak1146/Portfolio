"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import SectionWrapper from "@/components/SectionWrapper";

export default function Hero() {
  return (
    <SectionWrapper>
    <section className="relative min-h-screen flex items-center overflow-hidden bg-transparent">

      {/* Background Glow */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/20 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-violet-500/20 blur-[160px]" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-16 px-6 pt-24 lg:flex-row">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="mb-5 inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
            🟢 Available for Full-Time Opportunities
          </span>

          <h2 className="mt-6 text-lg text-zinc-400">
            Hi, I'm
          </h2>

          <h1 className="mt-3 text-6xl font-extrabold leading-tight md:text-7xl">
  <span className="text-white">Vinayak</span>
  <br />
  <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
    Peharkar
  </span>
</h1>

          <p className="mt-6 text-xl font-medium text-zinc-300 md:text-2xl">
  Java Developer • Full Stack Engineer • AI Enthusiast
</p>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
  Final-year Computer Science student at VIT Vellore passionate about
  building scalable web applications and AI-powered solutions using
  Java, React, Next.js and Machine Learning. I enjoy solving real-world
  problems through clean code and modern technologies.
</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/resume/Vinayak_Peharkar_Resume.pdf"
              className="rounded-xl bg-white px-7 py-4 font-semibold text-black transition hover:scale-105"
            >
              Download Resume
            </a>

            <a
  href="#projects"
              className="rounded-xl border border-zinc-700 px-7 py-4 font-semibold text-white transition hover:border-white"
            >
              View Projects
            </a>
          </div>

          <div className="mt-10 flex gap-6 text-2xl text-zinc-400">
            <a href="https://github.com/Vinayak1146" target="_blank" rel="noreferrer">
              <FaGithub className="transition-all duration-300 hover:-translate-y-1 hover:text-blue-400" />
            </a>

            <a href="https://linkedin.com/in/vinayakpeharkar" target="_blank" rel="noreferrer">
              <FaLinkedin className="transition-all duration-300 hover:-translate-y-1 hover:text-blue-400" />
            </a>

            <a href="mailto:vinayakpeharkar36@gmail.com">
              <MdEmail className="transition-all duration-300 hover:-translate-y-1 hover:text-blue-400" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-blue-500/20 to-violet-500/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[36px] border border-blue-500/20 bg-white/5 p-3 backdrop-blur-xl shadow-[0_0_80px_rgba(59,130,246,0.25)]">
            <Image  
              src="/images/profile/vinayak.png"
              alt="Vinayak Peharkar"
              width={430}
              height={520}
              priority
              className="rounded-[28px] object-cover"
            />
          </div>
          <div className="absolute -left-10 top-12 rounded-xl border border-white/10 bg-black/60 px-4 py-2 text-sm text-white backdrop-blur-md">
  ☕ Java
</div>

<div className="absolute -right-8 bottom-16 rounded-xl border border-white/10 bg-black/60 px-4 py-2 text-sm text-white backdrop-blur-md">
  ⚛ React
</div>

<div className="absolute left-1/2 -bottom-6 -translate-x-1/2 rounded-xl border border-white/10 bg-black/60 px-4 py-2 text-sm text-white backdrop-blur-md">
  🤖 AI / ML
</div>
        </motion.div>

      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-zinc-500">
  ↓
</div>
    </section>
    </SectionWrapper>
  );
}