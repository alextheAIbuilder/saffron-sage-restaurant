"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const galleryItems = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=85",
    alt: "Restaurant interior ambiance",
    span: "col-span-2 row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=85",
    alt: "Elegantly plated fish dish",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1482275548304-a58859dc31b7?w=600&q=85",
    alt: "Handcrafted cocktail",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1530554764233-e79e16c91d08?w=600&q=85",
    alt: "Chef plating a dessert",
    span: "col-span-1 row-span-2",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85",
    alt: "Warm dining room with candlelight",
    span: "col-span-2 row-span-1",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=85",
    alt: "Artisan bread and olive oil",
    span: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="relative py-28 md:py-40 bg-[#0a0906] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="section-label">Inside Saffron & Sage</span>
          <h2
            className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#f0e6d0]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            A{" "}
            <em className="text-gold-gradient not-italic">Visual Journey</em>
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 grid-rows-3 gap-3 md:gap-4"
          style={{ gridAutoRows: "200px" }}
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`relative overflow-hidden group cursor-pointer ${item.span}`}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className={`object-cover transition-all duration-700 ${
                  hovered === item.id ? "scale-110" : "scale-100"
                }`}
              />
              {/* Default dark overlay */}
              <div className="absolute inset-0 bg-[#0a0906]/20 group-hover:bg-[#0a0906]/0 transition-all duration-500" />
              {/* Hover reveal */}
              <motion.div
                animate={{
                  opacity: hovered === item.id ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-[#0a0906]/70 via-transparent to-transparent flex items-end p-4"
              >
                <p className="text-[#f0e6d0] text-xs tracking-widest uppercase">
                  {item.alt}
                </p>
              </motion.div>
              {/* Gold corner accents on hover */}
              <div
                className={`absolute top-2 left-2 w-6 h-6 border-t border-l border-[#c8922a] transition-opacity duration-500 ${
                  hovered === item.id ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`absolute bottom-2 right-2 w-6 h-6 border-b border-r border-[#c8922a] transition-opacity duration-500 ${
                  hovered === item.id ? "opacity-100" : "opacity-0"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-[#5a4e3c] text-sm">
            Follow our journey{" "}
            <span className="text-[#c8922a] hover:text-[#e8c175] transition-colors cursor-pointer">
              @saffronandsage.nyc
            </span>{" "}
            on Instagram
          </p>
        </motion.div>
      </div>
    </section>
  );
}
