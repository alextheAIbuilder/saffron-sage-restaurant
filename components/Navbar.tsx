"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Story", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Chef", href: "#chef" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reservations" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" as const }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0906]/95 backdrop-blur-md border-b border-[#2a251d]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex flex-col items-start leading-none group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span
              className="font-serif text-[1.35rem] font-bold tracking-wide text-[#f0e6d0] group-hover:text-[#e8c175] transition-colors duration-300"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Saffron & Sage
            </span>
            <span className="text-[0.6rem] font-sans tracking-[0.25em] uppercase text-[#c8922a] mt-0.5">
              Fine Dining
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="nav-link"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavClick("#reservations")}
              className="hidden md:block btn-gold text-[0.65rem] px-5 py-3"
            >
              <span>Reserve a Table</span>
            </button>
            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 w-6 h-6 justify-center items-end"
              aria-label="Toggle menu"
            >
              <span
                className={`block h-px bg-[#c8922a] transition-all duration-300 ${mobileOpen ? "w-6 rotate-45 translate-y-[4px]" : "w-6"}`}
              />
              <span
                className={`block h-px bg-[#c8922a] transition-all duration-300 ${mobileOpen ? "opacity-0 w-0" : "w-4"}`}
              />
              <span
                className={`block h-px bg-[#c8922a] transition-all duration-300 ${mobileOpen ? "w-6 -rotate-45 -translate-y-[8px]" : "w-5"}`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: "easeOut" as const }}
            className="fixed inset-0 z-40 bg-[#0a0906]/98 backdrop-blur-md flex flex-col justify-center items-center gap-10 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                onClick={() => handleNavClick(link.href)}
                className="font-serif text-3xl text-[#f0e6d0] hover:text-[#e8c175] transition-colors duration-300"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              onClick={() => handleNavClick("#reservations")}
              className="btn-gold mt-4"
            >
              <span>Reserve a Table</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
