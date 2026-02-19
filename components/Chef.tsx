"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const accolades = [
  { year: "2024", award: "Michelin Guide", detail: "Recommended" },
  { year: "2023", award: "James Beard", detail: "Semifinalist · Best Chef NYC" },
  { year: "2022", award: "New York Times", detail: "★★★ Three Stars" },
  { year: "2021", award: "Eater NY", detail: "Restaurant of the Year" },
];

export default function Chef() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      id="chef"
      ref={sectionRef}
      className="relative py-0 overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 scale-110"
      >
        <Image
          src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1800&q=85"
          alt="Chef Amara Osei at work"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0906] via-[#0a0906]/85 to-[#0a0906]/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0906]/30 via-transparent to-[#0a0906]/30" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-36 md:py-48">
        <div className="max-w-2xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label">The Craft Behind the Plate</span>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1, ease: "easeOut" as const }}
          >
            <h2
              className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-[#f0e6d0] leading-[1.05]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Chef{" "}
              <span className="text-gold-gradient italic">Amara Osei</span>
            </h2>
            <p className="mt-2 text-[#7a6a55] text-sm tracking-widest uppercase">
              Executive Chef & Co-Founder
            </p>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-8 space-y-4"
          >
            <p className="text-[#c4b49a] leading-relaxed text-[1.05rem]">
              Trained at Le Cordon Bleu Paris, refined in the kitchens of
              Alain Passard and Yotam Ottolenghi, Chef Amara spent a decade
              wandering spice markets from Marrakech to Mumbai — not as a
              tourist, but as a student.
            </p>
            <p className="text-[#7a6a55] leading-relaxed">
              "A good spice doesn't overpower — it whispers. My job is to make
              sure every whisper is heard." Her 11-course tasting menu changes
              every 8 weeks, always guided by what the season insists upon.
            </p>
          </motion.div>

          {/* Blockquote */}
          <motion.blockquote
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-10 pl-6 border-l-2 border-[#c8922a]"
          >
            <p
              className="font-serif italic text-xl text-[#e8c175] leading-relaxed"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              "I don't cook food. I cook memories — the ones you didn't know
              you had."
            </p>
            <cite className="mt-3 block text-[#5a4e3c] text-xs tracking-widest uppercase not-italic">
              — Amara Osei
            </cite>
          </motion.blockquote>

          {/* Accolades */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-12 space-y-3"
          >
            <span className="section-label">Recognition</span>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {accolades.map((a, i) => (
                <motion.div
                  key={a.award}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.07 }}
                  className="flex items-start gap-3 bg-[#0a0906]/60 backdrop-blur-sm border border-[#2a251d] p-3"
                >
                  <span className="text-[#c8922a] text-xs font-mono mt-0.5">
                    {a.year}
                  </span>
                  <div>
                    <div className="text-[#f0e6d0] text-sm font-medium">
                      {a.award}
                    </div>
                    <div className="text-[#5a4e3c] text-xs">{a.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
