"use client";

import { useEffect } from "react";
import { X, ExternalLink, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pdf: string;
}

export default function CertificateModal({
  isOpen,
  onClose,
  title,
  pdf,
}: CertificateModalProps) {

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{
  type: "spring",
  stiffness: 220,
  damping: 22,
}}
            className="fixed left-1/2 top-1/2 z-[101] w-[95%] max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-6">
  <div>
    <h2 className="text-xl font-bold text-white">{title}</h2>
    <p className="mt-1 text-sm text-zinc-400">
      Verified Professional Certificate
    </p>
  </div>

  <button
    onClick={onClose}
    className="rounded-full p-2 transition hover:bg-white/10"
  >
    <X className="h-5 w-5 text-white" />
  </button>
</div>

            <div className="p-6">
  <div className="overflow-hidden rounded-2xl border border-white/10">
    <iframe
      src={pdf}
      className="h-[70vh] w-full bg-white"
      title={title}
    />
  </div>
</div>

            <div className="flex justify-end gap-4 p-6">
              <a
                href={pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
              >
                <ExternalLink size={18} />
                Open PDF
              </a>

              <a
                href={pdf}
                download
                className="flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-white transition hover:bg-white/10"
              >
                <Download size={18} />
                Download
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}