"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import toast from "react-hot-toast";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("SUBMIT WORKING");
    alert("Form submitted");

    setLoading(true);
    

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mjgndzny", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
  toast.success("Message sent successfully! 🚀");
  form.reset();
} else {
  toast.error("Failed to send message.");
}
    } catch {
  toast.error("Something went wrong.");
}

    setLoading(false);
  };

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

                  <a
                    href="mailto:vinayakpeharkar36@gmail.com"
                    className="text-white hover:text-blue-400 transition"
                  >
                    vinayakpeharkar36@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-blue-400" />

                <div>
                  <p className="text-zinc-500">Phone</p>

                  <a
                    href="tel:+919359050012"
                    className="text-white hover:text-blue-400 transition"
                  >
                    +91 9359050012
                  </a>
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

            <form
  onSubmit={handleSubmit}
  className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
>
              <input
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full rounded-xl border border-zinc-700 bg-transparent p-4 text-white outline-none transition focus:border-blue-500"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="Email Address"
                className="w-full rounded-xl border border-zinc-700 bg-transparent p-4 text-white outline-none transition focus:border-blue-500"
              />

              <textarea
                rows={5}
                name="message"
                required
                placeholder="Your Message"
                className="w-full rounded-xl border border-zinc-700 bg-transparent p-4 text-white outline-none transition focus:border-blue-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={18} />

                {loading ? "Sending..." : "Send Message"}
              </button>

              
            </form>
          </div>
        </div>
      </section>
    </SectionWrapper>
  );
}