"use client";

import { motion } from "framer-motion";
import AnimatedBackground from "@/components/AnimatedBackground";
import SparkleElements from "@/components/SparkleElements";
import CareerTimeline from "@/components/CareerTimeline";
import PrinciplesGrid from "@/components/PrinciplesGrid";
import PageTransition from "@/components/PageTransition";
import { profile } from "@/data/profile";

export default function AboutPage() {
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
            I&apos;m Abhishek.
          </motion.h1>
        </div>
      </AnimatedBackground>

      {/* ====== Bio Section ====== */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-primary-warm to-primary-light overflow-hidden flex items-center justify-center">
              {/* Placeholder — replace with actual photo */}
              <div className="w-full h-full bg-gradient-to-br from-orange-200 to-yellow-200 flex items-center justify-center">
                <span className="text-6xl md:text-7xl font-bold text-text-heading/30">
                  AP
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bio Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-text-heading leading-snug mb-6"
            >
              I&apos;m a Technical Strategist working from Gurugram, India.
            </motion.h2>

            {profile.about.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                className="text-text-body leading-relaxed mb-4"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ====== Career Timeline ====== */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <CareerTimeline />
      </section>

      {/* ====== Collaboration CTA ====== */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-heading leading-snug mb-6"
        >
          Let&apos;s collaborate if you&apos;re looking for strategic technical
          leadership, innovation, or digital transformation.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-body leading-relaxed max-w-2xl"
        >
          I believe in leveraging technology to create meaningful impact —
          whether it&apos;s streamlining service delivery, empowering teams
          through Agile practices, or building products that bridge the gap
          between complexity and usability. If you share this vision, I&apos;d
          love to connect.
        </motion.p>
      </section>

      {/* ====== Work Principles ====== */}
      <section className="max-w-4xl mx-auto px-6 py-8 mb-8">
        <PrinciplesGrid />
      </section>

      {/* ====== Personal Story ====== */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-text-body leading-relaxed"
        >
          <p>
            Before I stepped into the world of technical strategy and project
            management, I was a Support Engineer learning the ropes of system
            hardware and software at LookingGlass+Kryptos. Those early
            experiences of troubleshooting and collaborating across departments
            shaped my understanding of how technology underpins everything.
          </p>
          <p>
            My time at Unifyed was transformative — spending over 7 years growing
            from Implementation Engineer to Technical Project Manager taught me
            that the best solutions come from understanding both the technical
            details and the human needs behind every project.
          </p>
          <p>
            Outside work, I&apos;m passionate about education. I&apos;ve been
            volunteering as an independent educator at The Mountain
            Children&apos;s Foundation since 2018, working to make learning
            accessible and meaningful for children who need it most.
          </p>
        </motion.div>
      </section>
    </PageTransition>
  );
}
