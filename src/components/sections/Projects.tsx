"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";


const projects = [
  {
    title: "Careerly AI",
    description:
      "AI-powered career development platform with resume analysis, interview preparation and personalized career roadmap.",
    image: "/images/projects/careerly.png",
    tech: ["Next.js", "React", "OpenAI", "MongoDB"],
    
  },
  {
    title: "TypeMind",
    description:
      "Mental fatigue detection system using Machine Learning and keyboard/mouse behaviour analysis.",
    image: "/images/projects/typemind.png",
    tech: ["Python", "Random Forest", "Gradio"],
    
  },
  {
    title: "Secure MERN Authentication",
    description:
      "Secure authentication system using JWT, OTP verification and encrypted passwords.",
    image: "/images/projects/auth.png",
    tech: ["React", "Node.js", "MongoDB", "JWT"],
    
  },
];

export default function Projects() {
  return (
    <SectionWrapper>
    <section
      id="projects"
      className="bg-transparent py-28 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <p className="text-blue-500 uppercase tracking-[5px] font-semibold">
          Projects
        </p>

        <h2 className="mt-4 text-5xl font-bold text-white">
          Featured Projects
        </h2>

        <div className="mt-20 grid gap-8 lg:grid-cols-2">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
             className={`overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]
${index === 0 ? "lg:col-span-2" : ""}`}
            >

              <Image
                src={project.image}
                alt={project.title}
                width={700}
                height={400}
                className={`w-full object-cover transition-transform duration-500 hover:scale-105 ${
  index === 0 ? "h-80" : "h-56"
}`}
              />

              <div className="p-6">
                {index === 0 && (
  <span className="mb-4 inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
    ⭐ Featured Project
  </span>
)}

                <h3
  className={`font-bold text-white ${
    index === 0 ? "text-4xl" : "text-2xl"
  }`}
>
                  {project.title}
                </h3>

                <p
  className={`mt-4 leading-7 text-zinc-400 ${
    index === 0 ? "max-w-3xl text-lg" : ""
  }`}
>
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400"
                    >
                      {tech}
                    </span>
                  ))}

                </div>
                <div className="mt-8 border-t border-white/10 pt-4">
  <p className="text-sm text-zinc-500">
    Currently under active development. More features coming soon.
  </p>
</div>

                

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
    </SectionWrapper>
  );
}