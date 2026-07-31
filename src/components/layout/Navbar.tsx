"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("home");

const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

useEffect(() => {
  const handleScroll = () => {
    const sections = navLinks.map((link) =>
      document.getElementById(link.id)
    );

    let current = "home";

    sections.forEach((section) => {
      if (!section) return;

      const top = section.offsetTop - 120;
      const bottom = top + section.offsetHeight;

      if (window.scrollY >= top && window.scrollY < bottom) {
        current = section.id;
      }
    });

    setActiveSection(current);
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-2xl shadow-lg shadow-black/20">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link href="/" className="text-2xl font-extrabold tracking-tight">
  <span className="text-white">Vinayak</span>
  <span className="text-blue-500">.</span>
</Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
  {navLinks.map((link) => (
    <a
      key={link.id}
      href={`#${link.id}`}
      className={`relative transition-all duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-blue-500 after:transition-all
      ${
        activeSection === link.id
          ? "text-blue-400 after:w-full"
          : "text-zinc-400 hover:text-blue-400 after:w-0 hover:after:w-full"
      }`}
    >
      {link.label}
    </a>
  ))}
</nav>

        <div className="flex items-center gap-4">

          <a
            href="https://github.com/Vinayak1146"
            target="_blank"
          >
            <FaGithub
  size={20}
  className="text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:text-blue-400"
/>
          </a>

          <a
            href="https://linkedin.com/in/vinayakpeharkar"
            target="_blank"
          >
            <FaLinkedin
  size={20}
  className="text-zinc-400 hover:text-white transition"
/>
          </a>

          <a
            href="mailto:vinayakpeharkar36@gmail.com"
          >
            <MdEmail
  size={20}
  className="text-zinc-400 hover:text-white transition"
/>
          </a>

        </div>

      </div>
    </header>
  );
}