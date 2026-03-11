"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function PrinciplesGrid() {
  return (
    <div className="bg-bg-card/60 rounded-3xl p-8 md:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {profile.workPrinciples.map((principle, index) => (
          <motion.div
            key={principle.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <span className="text-2xl font-bold text-primary/40">
              {principle.number}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-text-heading mt-2 mb-3">
              {principle.title}
            </h3>
            <p className="text-text-body leading-relaxed">
              {principle.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
