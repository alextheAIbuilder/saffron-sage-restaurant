"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function useReveal() {
  return {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.9, ease: "easeOut" as const },
  };
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 md:py-40 overflow-hidden"
    >
      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-[#0a0906]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(200,146,42,0.04),transparent)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            {...useReveal()}
            className="relative order-2 lg:order-1"
          >
            {/* Main image */}
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.div style={{ y: imageY }} className="absolute inset-0 scale-110">
                <Image
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85"
                  alt="Chef preparing a dish at Saffron & Sage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </motion.div>
              {/* Gold corner accent */}
              <div className="absolute inset-0 border border-[#c8922a]/20" />
              <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-[#c8922a]" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-[#c8922a]" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-4 md:-right-10 bg-[#1c1a16] border border-[#2a251d] p-6 shadow-2xl shadow-black/50"
            >
              <div className="flex gap-8">
                <div className="text-center">
                  <span className="block text-3xl font-serif font-bold text-[#e8c175]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    7
                  </span>
                  <span className="section-label mt-1 block">Awards</span>
                </div>
                <div className="w-px bg-[#2a251d]" />
                <div className="text-center">
                  <span className="block text-3xl font-serif font-bold text-[#e8c175]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    18
                  </span>
                  <span className="section-label mt-1 block">Covers</span>
                </div>
                <div className="w-px bg-[#2a251d]" />
                <div className="text-center">
                  <span className="block text-3xl font-serif font-bold text-[#e8c175]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    5★
                  </span>
                  <span className="section-label mt-1 block">Rated</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <div className="order-1 lg:order-2 space-y-8">
            <motion.div {...useReveal()}>
              <span className="section-label">Our Story</span>
              <h2
                className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#f0e6d0] leading-[1.1]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Born from a Love of{" "}
                <em className="text-gold-gradient not-italic">Ancient Flavours</em>
              </h2>
            </motion.div>

            <motion.div
              {...useReveal()}
              transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" as const }}
            >
              <p className="text-[#c4b49a] leading-relaxed text-[1.05rem]">
                Saffron & Sage was born in 2018 when chef Amara Osei returned
                from a decade-long journey through Persia, the Levant, and South
                Asia — carrying with her not just recipes, but stories of the
                people who shaped them.
              </p>
            </motion.div>

            <motion.div
              {...useReveal()}
              transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" as const }}
            >
              <p className="text-[#c4b49a] leading-relaxed text-[1.05rem]">
                Our 18-cover dining room is intentionally intimate — a space
                where conversation lingers, candles burn low, and every dish
                carries the weight of tradition with the levity of modern craft.
                We source single-origin saffron from Khorasan, hand-harvested
                sage from our rooftop garden, and every protein direct from
                farmers we know by name.
              </p>
            </motion.div>

            {/* Philosophy pillars */}
            <motion.div
              {...useReveal()}
              transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" as const }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4"
            >
              {[
                {
                  icon: "✦",
                  title: "Farm Direct",
                  desc: "Every ingredient traced to source",
                },
                {
                  icon: "✦",
                  title: "Zero Waste",
                  desc: "Root-to-stem, nose-to-tail philosophy",
                },
                {
                  icon: "✦",
                  title: "Seasonal",
                  desc: "Menu changes with the earth",
                },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-[#c8922a]/30 pl-4">
                  <span className="text-[#c8922a] text-xs">{item.icon}</span>
                  <h4
                    className="font-serif text-[#f0e6d0] font-semibold mt-1 mb-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h4>
                  <p className="text-[#7a6a55] text-sm">{item.desc}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              {...useReveal()}
              transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" as const }}
              className="pt-2"
            >
              <button
                onClick={() =>
                  document
                    .querySelector("#reservations")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-outline"
              >
                <span>Plan Your Visit</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
