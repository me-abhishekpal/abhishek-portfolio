"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function CareerTimeline() {
  const minYear = 2014;
  const maxYear = 2026;
  const totalSpan = maxYear - minYear;

  const colors = [
    "bg-[#C2410C]",
    "bg-[#9A3412]",
    "bg-[#B45309]",
    "bg-[#92400E]",
    "bg-text-heading",
  ];

  return (
    <div className="py-16">
      <div className="space-y-4">
        {profile.careerTimeline.map((item, index) => {
          const startOffset =
            ((item.startYear - minYear) / totalSpan) * 100;
          const width =
            (((item.endYear || maxYear) - item.startYear) / totalSpan) * 100;

          return (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, x: -40, scaleX: 0.3 }}
              whileInView={{ opacity: 1, x: 0, scaleX: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              className="relative"
              style={{ marginLeft: `${startOffset}%` }}
            >
              <div
                className={`${colors[index % colors.length]} rounded-full px-6 py-4 inline-flex items-center justify-between gap-6 min-w-[220px]`}
                style={{ width: `${Math.max(width, 18)}%` }}
              >
                <div>
                  <p className="text-white font-bold text-sm md:text-base">
                    {item.company}
                  </p>
                  <p className="text-white/80 text-xs md:text-sm">
                    {item.role}
                  </p>
                </div>
                <span className="text-white font-bold text-lg md:text-xl whitespace-nowrap">
                  {item.startYear.toString().slice(-2)}–
                  {item.endYear === 2026
                    ? "~"
                    : item.endYear.toString().slice(-2)}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
