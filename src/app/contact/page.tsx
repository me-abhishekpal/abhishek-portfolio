"use client";

import { motion } from "framer-motion";
import AnimatedBackground from "@/components/AnimatedBackground";
import SparkleElements from "@/components/SparkleElements";
import ContactForm from "@/components/ContactForm";
import DownloadResume from "@/components/DownloadResume";
import PageTransition from "@/components/PageTransition";
import { profile } from "@/data/profile";

export default function ContactPage() {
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
            Let&apos;s Connect.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-center text-lg text-text-body mt-6 max-w-xl mx-auto"
          >
            Have a project in mind, want to discuss a collaboration, or just
            want to say hello? I&apos;d love to hear from you.
          </motion.p>
        </div>
      </AnimatedBackground>

      {/* ====== Contact Content ====== */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-text-heading mb-6">
              Send a Message
            </h2>
            <ContactForm />
          </motion.div>

          {/* Right: Social Links + Resume */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Social Links */}
            <div>
              <h2 className="text-2xl font-bold text-text-heading mb-6">
                Find Me Elsewhere
              </h2>

              <div className="space-y-4">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-bg-card rounded-2xl p-5 hover:bg-bg-card-alt transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#0A66C2] rounded-xl flex items-center justify-center shrink-0">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="white"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-text-heading group-hover:text-primary transition-colors">
                      LinkedIn
                    </p>
                    <p className="text-sm text-text-muted">
                      /in/me-abhishekpal
                    </p>
                  </div>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-bg-card rounded-2xl p-5 hover:bg-bg-card-alt transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#24292e] rounded-xl flex items-center justify-center shrink-0">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="white"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-text-heading group-hover:text-primary transition-colors">
                      GitHub
                    </p>
                    <p className="text-sm text-text-muted">@abhishekpal</p>
                  </div>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 bg-bg-card rounded-2xl p-5 hover:bg-bg-card-alt transition-colors group"
                >
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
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
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-text-heading group-hover:text-primary transition-colors">
                      Email
                    </p>
                    <p className="text-sm text-text-muted">{profile.email}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Resume Download */}
            <div className="bg-bg-card rounded-3xl p-8 text-center">
              <h3 className="text-xl font-bold text-text-heading mb-3">
                Want a PDF?
              </h3>
              <p className="text-text-body mb-6">
                Download my resume to review offline or share with your team.
              </p>
              <DownloadResume />
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
