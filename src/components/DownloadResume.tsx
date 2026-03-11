"use client";

import { motion } from "framer-motion";

export default function DownloadResume() {
  return (
    <motion.a
      href="/resume.pdf"
      download
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-text-heading transition-colors shadow-lg shadow-primary/20"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
      Download Resume
    </motion.a>
  );
}
