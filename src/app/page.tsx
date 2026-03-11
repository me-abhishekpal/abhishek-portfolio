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
      <AnimatedBackground className="min-h-[90vh] flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <SparkleElements />

        <div className="text-center max-w-4xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-text-heading leading-[0.95] font-serif"
            style={{ letterSpacing: "-0.03em" }}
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
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-10 text-base md:text-lg text-text-body max-w-2xl mx-auto leading-relaxed"
          >
            I&apos;m passionate about bridging the gap between technology and
            business, delivering exceptional results through strategic thinking
            and innovation.
          </motion.p>
        </div>
      </AnimatedBackground>

      {/* ====== Featured Work Section ====== */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-text-heading mb-16 font-serif"
          style={{ letterSpacing: "-0.02em" }}
        >
          Featured Work.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-text-heading mb-12 font-serif"
          style={{ letterSpacing: "-0.02em" }}
        >
          What I&apos;m Working On.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-base md:text-lg text-text-body max-w-3xl leading-relaxed mb-12"
        >
          Currently driving service delivery excellence at OculusIT while
          continuing my volunteer work as an independent educator at The Mountain
          Children&apos;s Foundation — where I&apos;ve been contributing for
          over 8 years.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-bg-card hover:bg-bg-card-alt rounded-3xl p-8 transition-colors duration-300 border border-primary/10"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              Day Job
            </span>
            <h3 className="text-2xl font-bold text-text-heading mt-4 font-serif">
              OculusIT
            </h3>
            <p className="text-text-body mt-2">
              Senior Technical Service Delivery Manager
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-bg-card hover:bg-bg-card-alt rounded-3xl p-8 transition-colors duration-300 border border-primary/10"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-primary">
              Volunteering
            </span>
            <h3 className="text-2xl font-bold text-text-heading mt-4 font-serif">
              The Mountain Children&apos;s Foundation
            </h3>
            <p className="text-text-body mt-2">
              Independent Educator · Since 2018
            </p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
