"use client";

import { motion } from "framer-motion";
import AnimatedBackground from "@/components/AnimatedBackground";
import SparkleElements from "@/components/SparkleElements";
import WorkCard from "@/components/WorkCard";
import PageTransition from "@/components/PageTransition";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <PageTransition>
      {/* ====== Hero Section ====== */}
      <AnimatedBackground className="min-h-[85vh] flex flex-col items-center justify-center px-6 relative">
        <SparkleElements />

        <div className="text-center max-w-3xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-text-heading leading-[1.05] tracking-tight"
          >
            Hi. I&apos;m Abhishek.
            <br />
            A Technical
            <br />
            Strategist.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="mt-8 text-lg md:text-xl text-text-body max-w-xl mx-auto leading-relaxed"
          >
            I&apos;m passionate about bridging the gap between technology and
            business, delivering exceptional results through strategic thinking
            and innovation.
          </motion.p>
        </div>
      </AnimatedBackground>

      {/* ====== Featured Work Section ====== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-text-heading mb-12"
        >
          Featured Work.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.featuredWork.map((work, index) => (
            <WorkCard
              key={work.company}
              title={work.title}
              company={work.company}
              description={work.description}
              bgColor={work.bgColor}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ====== What I'm Working On Section ====== */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-text-heading mb-8"
        >
          What I&apos;m Working On.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-text-body max-w-2xl leading-relaxed mb-8"
        >
          Currently driving service delivery excellence at OculusIT while
          continuing my volunteer work as an independent educator at The Mountain
          Children&apos;s Foundation — where I&apos;ve been contributing for
          over 8 years.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-bg-card rounded-2xl p-6"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-text-muted">
              Day Job
            </span>
            <h3 className="text-xl font-bold text-text-heading mt-2">
              OculusIT
            </h3>
            <p className="text-text-body mt-1">
              Senior Technical Service Delivery Manager
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-bg-card rounded-2xl p-6"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-text-muted">
              Volunteering
            </span>
            <h3 className="text-xl font-bold text-text-heading mt-2">
              The Mountain Children&apos;s Foundation
            </h3>
            <p className="text-text-body mt-1">
              Independent Educator · Since 2018
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
