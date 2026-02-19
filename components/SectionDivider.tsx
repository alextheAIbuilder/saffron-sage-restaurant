"use client";

import { motion } from "framer-motion";

interface SectionDividerProps {
  label?: string;
}

export default function SectionDivider({ label }: SectionDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: "easeOut" as const }}
      className="flex items-center justify-center gap-6 py-2 origin-center"
    >
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#2a251d]" />
      {label ? (
        <span className="section-label">{label}</span>
      ) : (
        <div className="flex gap-2">
          <span className="text-[#c8922a] text-xs">✦</span>
          <span className="text-[#3a3028] text-xs">✦</span>
          <span className="text-[#c8922a] text-xs">✦</span>
        </div>
      )}
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#2a251d]" />
    </motion.div>
  );
}
