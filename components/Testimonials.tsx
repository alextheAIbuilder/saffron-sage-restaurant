"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "I've dined at three-star restaurants across Paris and Tokyo. Saffron & Sage belongs in that conversation — but it has something the others don't: warmth. The saffron scallop alone is worth the flight.",
    author: "Elena Marchetti",
    role: "Food Critic, La Dolce Vita Magazine",
    stars: 5,
  },
  {
    id: 2,
    quote:
      "Our anniversary dinner was the most extraordinary meal of our lives. Chef Amara came to our table afterward and spoke about every dish with such passion. The lamb saddle at the second sitting is transcendent.",
    author: "Marcus & Priya Holloway",
    role: "Returning Guests, 6 visits",
    stars: 5,
  },
  {
    id: 3,
    quote:
      "The tasting menu is a masterclass in restraint and boldness — often in the same bite. The saffron tagliolini had me texting friends immediately. I've already booked my return for next month.",
    author: "James Okonkwo",
    role: "Chef & Restaurant Consultant",
    stars: 5,
  },
  {
    id: 4,
    quote:
      "Every detail, from the hand-thrown ceramics to the curated playlist, speaks to an obsessive care for experience. Saffron & Sage doesn't just serve dinner — it authors an evening.",
    author: "Sophie Laurent",
    role: "Travel & Lifestyle Editor, Condé Nast",
    stars: 5,
  },
];

const pressLogos = [
  { name: "New York Times", stars: "★★★" },
  { name: "Michelin Guide", stars: "⬛ Recommended" },
  { name: "Eater NY", stars: "Essential" },
  { name: "Food & Wine", stars: "Best New" },
  { name: "Bon Appétit", stars: "Top 10" },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="testimonials"
      className="relative py-28 md:py-40 bg-[#0c0b09] overflow-hidden"
    >
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#c8922a]/4 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <span className="section-label">From Our Guests</span>
          <h2
            className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-bold text-[#f0e6d0]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            What They{" "}
            <em className="text-gold-gradient not-italic">Remember</em>
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative min-h-[260px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
              className="testimonial-card w-full text-center px-4 md:px-16"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[active].stars }).map(
                  (_, i) => (
                    <span key={i} className="text-[#c8922a] text-base">
                      ★
                    </span>
                  )
                )}
              </div>

              {/* Quote */}
              <p
                className="font-serif italic text-[1.2rem] md:text-[1.45rem] text-[#e8d9c4] leading-relaxed mb-8 max-w-3xl mx-auto"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                "{testimonials[active].quote}"
              </p>

              {/* Author */}
              <div className="flex flex-col items-center gap-1">
                <div className="h-px w-10 bg-[#c8922a] mb-3" />
                <span className="text-[#f0e6d0] font-medium text-sm">
                  {testimonials[active].author}
                </span>
                <span className="text-[#5a4e3c] text-xs tracking-widest uppercase">
                  {testimonials[active].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-300 ${
                i === active
                  ? "w-8 h-1 bg-[#c8922a]"
                  : "w-2 h-1 bg-[#2a251d] hover:bg-[#5a4e3c]"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* Press logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-24 border-t border-[#1e1c17] pt-14"
        >
          <p className="text-center section-label mb-8">As Seen In</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
            {pressLogos.map((logo, i) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className="text-center"
              >
                <span
                  className="font-serif text-[#3a3028] text-lg font-semibold tracking-wide hover:text-[#5a4e3c] transition-colors cursor-default"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {logo.name}
                </span>
                <div className="text-[#c8922a] text-xs mt-1">{logo.stars}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
