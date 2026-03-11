"use client";

import { motion } from "framer-motion";

interface WorkCardProps {
  title: string;
  company: string;
  description: string;
  bgColor: string;
  index: number;
}

export default function WorkCard({
  title,
  company,
  description,
  bgColor,
  index,
}: WorkCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="work-card rounded-3xl overflow-hidden cursor-pointer"
      style={{ backgroundColor: bgColor }}
    >
      <div className="p-8 md:p-10">
        {/* Company label */}
        <div className="flex justify-end mb-6">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-text-heading/60">
            {company}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-3xl md:text-4xl font-bold text-text-heading mb-4">
          {title}
        </h3>

        {/* Description */}
        <p className="text-text-body/80 text-base leading-relaxed max-w-lg">
          {description}
        </p>

        {/* Decorative element — mimics Sean's app screenshots with abstract shape */}
        <div className="mt-8 rounded-2xl bg-white/40 backdrop-blur-sm p-6 h-32 flex items-center justify-center">
          <div className="flex gap-3 items-center">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: "rgba(120,53,15,0.3)" }}
            />
            <div className="w-24 h-2 rounded-full bg-text-heading/15" />
            <div className="w-16 h-2 rounded-full bg-text-heading/10" />
            <div className="w-20 h-2 rounded-full bg-text-heading/15" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
