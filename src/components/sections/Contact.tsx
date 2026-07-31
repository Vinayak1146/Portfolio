"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";

export default function Contact() {
  return (
    <SectionWrapper>
    <section id="contact" className="bg-transparent py-28 px-6">
      <div className="mx-auto max-w-6xl">

        <p className="text-blue-500 uppercase tracking-[5px] font-semibold">
          Contact
        </p>

        <h2 className="mt-4 text-5xl font-bold text-white">
          Let's Work Together
        </h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            <div className="flex items-center gap-4">
              <Mail className="text-blue-400" />
              <div>
                <p className="text-zinc-500">Email</p>
                <p className="text-white">vinayakpeharkar36@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-blue-400" />
              <div>
                <p className="text-zinc-500">Phone</p>
                <p className="text-white">+91 9359050012</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-blue-400" />
              <div>
                <p className="text-zinc-500">Location</p>
                <p className="text-white">
                  Chhatrapati Sambhajinagar, Maharashtra
                </p>
              </div>
            </div>

          </motion.div>

          {/* Right Side */}

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >

            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border border-zinc-700 bg-transparent p-4 text-white outline-none focus:border-blue-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-xl border border-zinc-700 bg-transparent p-4 text-white outline-none focus:border-blue-500"
            />

            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full rounded-xl border border-zinc-700 bg-transparent p-4 text-white outline-none focus:border-blue-500"
            />

            <button
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              <Send size={18} />
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
    </SectionWrapper>
  );
}