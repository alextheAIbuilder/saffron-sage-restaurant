"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Starters", "Mains", "Desserts", "Drinks"];

const menuItems = [
  {
    id: 1,
    category: "Starters",
    name: "Saffron-Laced Scallop",
    description:
      "Pan-seared king scallops, Khorasan saffron beurre blanc, micro-cress, crispy shallots",
    price: "$32",
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600&q=85",
    tag: "Chef's Pick",
  },
  {
    id: 2,
    category: "Starters",
    name: "Burrata e Terra",
    description:
      "Hand-pulled burrata, roasted beet, pistachio crumble, aged balsamic reduction, sage oil",
    price: "$24",
    image:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&q=85",
    tag: null,
  },
  {
    id: 3,
    category: "Mains",
    name: "Bone-In Dry-Aged Rib",
    description:
      "45-day dry-aged prime rib, truffle jus, roasted bone marrow, Bordelaise, smoked potato purée",
    price: "$78",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=85",
    tag: "Signature",
  },
  {
    id: 4,
    category: "Mains",
    name: "Saffron Tagliolini",
    description:
      "House-made saffron pasta, Dungeness crab, bottarga, chilli oil, sourdough crumb",
    price: "$48",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=85",
    tag: "House Made",
  },
  {
    id: 5,
    category: "Mains",
    name: "Lamb Saddle Persien",
    description:
      "Slow-braised lamb saddle, rose harissa, pomegranate molasses, barberry pilaf, yoghurt",
    price: "$62",
    image:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=85",
    tag: null,
  },
  {
    id: 6,
    category: "Desserts",
    name: "Golden Honey Tart",
    description:
      "Wildflower honey custard, rose water gelée, saffron cream, candied pistachios, gold leaf",
    price: "$18",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=85",
    tag: "Must Try",
  },
  {
    id: 7,
    category: "Drinks",
    name: "The Golden Hour",
    description:
      "Aged bourbon, saffron-honey syrup, fresh lemon, activated charcoal bitters, smoked rosemary",
    price: "$22",
    image:
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=600&q=85",
    tag: "Cocktail",
  },
  {
    id: 8,
    category: "Drinks",
    name: "Sage & Citrus Spritz",
    description:
      "Hendricks gin, fresh sage, elderflower, yuzu, Fever Tree Mediterranean tonic, edible flower",
    price: "$19",
    image:
      "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=85",
    tag: null,
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative py-28 md:py-40 bg-[#0c0b09] overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_30%_60%,rgba(200,146,42,0.05),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_70%_30%,rgba(122,140,110,0.03),transparent)]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeOut" as const }}
          className="text-center mb-16"
        >
          <span className="section-label">Culinary Journey</span>
          <h2
            className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#f0e6d0] leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            The{" "}
            <em className="text-gold-gradient not-italic">Tasting Collection</em>
          </h2>
          <p className="mt-4 text-[#7a6a55] max-w-lg mx-auto text-sm">
            Each dish is a chapter in a longer story. We invite you to read it
            slowly.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs font-sans font-600 tracking-widest uppercase transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-[#c8922a] border-[#c8922a] text-[#0a0906]"
                  : "bg-transparent border-[#2a251d] text-[#7a6a55] hover:border-[#c8922a] hover:text-[#c8922a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.07,
                ease: "easeOut" as const,
              }}
              className="menu-card group bg-[#141210] border border-[#1e1c17] overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="menu-card-img object-cover transition-transform duration-700"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent" />
                {/* Tag */}
                {item.tag && (
                  <div className="absolute top-3 left-3 bg-[#c8922a] text-[#0a0906] text-[0.6rem] font-sans font-700 tracking-widest uppercase px-2 py-1">
                    {item.tag}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3
                    className="font-serif text-[#f0e6d0] font-semibold text-[1.05rem] leading-tight group-hover:text-[#e8c175] transition-colors duration-300"
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                    }}
                  >
                    {item.name}
                  </h3>
                  <span className="text-[#c8922a] font-sans font-semibold text-sm whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="text-[#5a4e3c] text-xs leading-relaxed">
                  {item.description}
                </p>
                {/* Bottom accent line */}
                <div className="mt-4 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#c8922a] to-transparent transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View full menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="text-[#5a4e3c] text-sm mb-6">
            Full tasting menu · Seasonal pairings · Vegetarian & vegan
            available
          </p>
          <button
            onClick={() =>
              document
                .querySelector("#reservations")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-gold"
          >
            <span>Book the Tasting Experience</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
