"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BrainCircuit, Database } from "lucide-react";
import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import CertificateModal from "@/components/CertificateModal";

const certifications = [
  {
  title: "IBM Cybersecurity Analyst",
  issuer: "IBM",
  year: "2025",
  pdf: "/certificates/ibm-cybersecurity.pdf",
  icon: <ShieldCheck className="h-8 w-8 text-sky-400" />,
  
},
  {
  title: "Oracle AI Foundations Associate",
  issuer: "Oracle",
  year: "2025",
  pdf: "/certificates/oracle-ai-foundations.pdf",
  icon: <BrainCircuit className="h-8 w-8 text-red-400" />,
  
},
  {
  title: "Azure Databricks & Spark for Data Engineers",
  issuer: "Udemy",
  year: "2026",
  pdf: "/certificates/azure-databricks.pdf",
  icon: <Database className="h-8 w-8 text-blue-400" />,
  
},
];

export default function Certifications() {
    const [selectedCertificate, setSelectedCertificate] = useState<{
  title: string;
  pdf: string;
} | null>(null);
  return (
    <SectionWrapper>
    <section id="certifications" className="bg-transparent py-28 px-6">

        <CertificateModal
  isOpen={selectedCertificate !== null}
  onClose={() => setSelectedCertificate(null)}
  title={selectedCertificate?.title ?? ""}
  pdf={selectedCertificate?.pdf ?? ""}
/>
      <div className="mx-auto max-w-7xl">
        <p className="text-blue-500 uppercase tracking-[5px] font-semibold">
          Certifications
        </p>

        <h2 className="mt-4 text-5xl font-bold text-white">
          Professional Certifications
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/5 bg-zinc-900/40 p-8 backdrop-blur-2xl shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40"
            >
              <div className="mb-6">{cert.icon}</div>

              <h3 className="text-xl font-semibold text-white">
                {cert.title}
              </h3>

              <p className="mt-2 text-zinc-400">{cert.issuer}</p>

              <span className="mt-6 inline-block rounded-full bg-blue-500/10 px-4 py-1 text-sm text-blue-400">
                {cert.year}
              </span>
              <button
  onClick={() =>
    setSelectedCertificate({
      title: cert.title,
      pdf: cert.pdf,
    })
  }
  className="mt-6 flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 transition-all duration-300 hover:bg-blue-500 hover:text-white"
>
  View Credential ↗
</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </SectionWrapper>
  );
}