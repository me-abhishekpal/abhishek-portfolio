"use client";

import { motion } from "framer-motion";
import AnimatedBackground from "@/components/AnimatedBackground";
import SparkleElements from "@/components/SparkleElements";
import PageTransition from "@/components/PageTransition";

export default function NotesPage() {
  return (
    <PageTransition>
      {/* ====== Hero ====== */}
      <AnimatedBackground className="pt-24 pb-16 px-6 relative">
        <SparkleElements />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold text-text-heading text-center"
          >
            Notes.
          </motion.h1>
        </div>
      </AnimatedBackground>

      {/* ====== Coming Soon ====== */}
      <section className="max-w-2xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="w-20 h-20 bg-bg-card rounded-full flex items-center justify-center mx-auto mb-8">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            >
              <path d="M12 19l7-7 3 3-7 7-3-3z" />
              <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
              <path d="M2 2l7.586 7.586" />
              <circle cx="11" cy="11" r="2" />
            </svg>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-text-heading mb-4">
            Coming Soon.
          </h2>

          <p className="text-text-body text-lg leading-relaxed max-w-md mx-auto">
            I&apos;m working on sharing my thoughts on technology, project
            management, cloud architecture, and lessons learned from 10+ years
            in the industry.
          </p>

          <p className="text-text-muted mt-6 text-sm">
            Stay tuned — this space will be filled with insights and stories
            soon.
          </p>
        </motion.div>
      </section>
    </PageTransition>
  );
}
