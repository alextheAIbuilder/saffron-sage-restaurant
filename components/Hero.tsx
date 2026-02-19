"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0.55, 0.85]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[700px] overflow-hidden flex items-center justify-center"
    >
      {/* Parallax Image */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 scale-110"
      >
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=90"
          alt="Saffron & Sage restaurant interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark gradient overlay */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#0a0906]/60 via-[#0a0906]/50 to-[#0a0906]"
      />

      {/* Vignette edges */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,#0a0906_100%)]" />

      {/* Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        {/* Pre-title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c8922a]" />
          <span className="section-label">Est. 2018 · New York City</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c8922a]" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" as const }}
          className="font-serif leading-[0.9] mb-6"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          <span className="block text-[clamp(3.5rem,8vw,7rem)] font-bold text-[#f0e6d0] tracking-tight">
            Where Spice
          </span>
          <span className="block text-[clamp(3.5rem,8vw,7rem)] font-bold italic text-gold-gradient tracking-tight">
            Meets Soul
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-[#c4b49a] text-lg md:text-xl leading-relaxed max-w-xl mx-auto mb-10 font-light"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          A sanctuary of flavour where ancient spice routes collide with
          contemporary artistry. Each plate, a journey. Each evening, a memory.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => {
              document
                .querySelector("#reservations")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-gold"
          >
            <span>Reserve Your Evening</span>
          </button>
          <button
            onClick={() => {
              document
                .querySelector("#menu")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline"
          >
            <span>Explore the Menu</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="section-label" style={{ letterSpacing: "0.2em" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" as const }}
          className="w-px h-12 bg-gradient-to-b from-[#c8922a] to-transparent"
        />
      </motion.div>
    </section>
  );
}
