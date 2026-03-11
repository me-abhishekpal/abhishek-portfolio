"use client";

import { motion } from "framer-motion";
import AnimatedBackground from "@/components/AnimatedBackground";
import SparkleElements from "@/components/SparkleElements";
import PageTransition from "@/components/PageTransition";
import { profile } from "@/data/profile";

export default function PlayPage() {
  const techInterests = [
    {
      name: "Flutter",
      description: "Near-native cross-platform development by Google",
    },
    {
      name: "Cloud Technologies",
      description: "AWS, GCP, OCI, Alibaba Cloud, Azure",
    },
    {
      name: "Linux & Systems",
      description: "Device drivers, operating systems, networking",
    },
    {
      name: "IoT",
      description: "Internet of Things and connected device ecosystems",
    },
    {
      name: "Agile & Scrum",
      description: "Facilitating team efficiency and product delivery",
    },
    {
      name: "AI & Emerging Tech",
      description: "Exploring how AI transforms service delivery",
    },
  ];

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
            Play.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-center text-lg text-text-body mt-6 max-w-xl mx-auto"
          >
            Beyond the day job — volunteering, side projects, certifications,
            and the technologies that keep me curious.
          </motion.p>
        </div>
      </AnimatedBackground>

      {/* ====== Volunteering ====== */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-orange-100 to-yellow-50 rounded-3xl p-8 md:p-12"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Volunteering
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading mt-3 mb-4">
            The Mountain Children&apos;s Foundation
          </h2>
          <p className="text-text-body leading-relaxed mb-4 max-w-2xl">
            Since January 2018, I&apos;ve been serving as an Independent
            Educator — working to make education accessible and impactful for
            children in underserved mountain communities. This volunteer work is
            deeply personal to me and one of the most rewarding parts of my
            life.
          </p>
          <div className="flex items-center gap-3 text-sm text-text-muted">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
              8+ years
            </span>
            <span>Independent Educator</span>
            <span>·</span>
            <span>Children&apos;s Education</span>
          </div>
        </motion.div>
      </section>

      {/* ====== Side Projects ====== */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-text-heading mb-8"
        >
          Side Projects.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-bg-card rounded-3xl p-8 md:p-10"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
              <span className="text-xl">🚀</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-text-heading">
                inLabz / inMagz
              </h3>
              <p className="text-sm text-text-muted mt-1">
                Founder · 2019 – 2020 · Dehradun, India
              </p>
              <p className="text-text-body mt-3 leading-relaxed">
                Founded a tech startup with a mission to change how people
                interact with their devices. Launched inMagz — a curated content
                platform bridging the gap between technology and ease of use,
                providing categorical content for different kinds of readers.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Flutter", "JavaScript", "Product Design", "Entrepreneurship"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-primary/8 text-text-muted px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ====== Certifications ====== */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-text-heading mb-8"
        >
          Certifications.
        </motion.h2>

        {profile.certifications.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-bg-card rounded-2xl p-6 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-text-heading rounded-xl flex items-center justify-center shrink-0">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-text-heading">{cert.name}</h3>
              <p className="text-sm text-text-muted">{cert.issuer}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ====== Tech Interests ====== */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-text-heading mb-8"
        >
          What Excites Me.
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {techInterests.map((interest, index) => (
            <motion.div
              key={interest.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-bg-card rounded-2xl p-5 hover:bg-bg-card-alt transition-colors"
            >
              <h3 className="font-bold text-text-heading">{interest.name}</h3>
              <p className="text-sm text-text-body mt-1">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
