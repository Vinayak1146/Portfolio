"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090B]"
        >
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 0.8,
            }}
            className="text-5xl font-extrabold tracking-widest"
          >
            <span className="text-white">V</span>
            <span className="text-blue-500">P</span>
          </motion.h1>

          <p className="mt-5 text-zinc-400">
            Loading Portfolio...
          </p>

          <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-zinc-800">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{
                repeat: Infinity,
                duration: 1,
                ease: "linear",
              }}
              className="h-full w-24 bg-blue-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}