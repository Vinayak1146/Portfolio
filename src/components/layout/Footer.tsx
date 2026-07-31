import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">

        <div>
          <h3 className="text-xl font-bold text-white">
            Vinayak Peharkar
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            Building modern web applications with Java, React & AI.
          </p>
        </div>

        <div className="flex gap-5 text-2xl">

          <a
            href="https://github.com/Vinayak1146"
            target="_blank"
            className="text-zinc-400 transition hover:text-white"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/vinayakpeharkar"
            target="_blank"
            className="text-zinc-400 transition hover:text-blue-400"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:vinayakpeharkar36@gmail.com"
            className="text-zinc-400 transition hover:text-red-400"
          >
            <MdEmail />
          </a>

        </div>

      </div>

      <div className="mt-8 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Vinayak Peharkar. All Rights Reserved.
      </div>
    </footer>
  );
}