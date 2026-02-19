"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    occasion: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="reservations"
      className="relative py-28 md:py-40 overflow-hidden bg-[#0c0b09]"
    >
      {/* BG image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1600&q=70"
          alt="Saffron and Sage dining room"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0c0b09] via-[#0c0b09]/90 to-[#0c0b09]" />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c8922a]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" as const }}
            className="lg:col-span-2 space-y-10"
          >
            <div>
              <span className="section-label">Make a Reservation</span>
              <h2
                className="mt-4 font-serif text-[clamp(2rem,3.5vw,3rem)] font-bold text-[#f0e6d0] leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Reserve Your{" "}
                <em className="text-gold-gradient not-italic">Evening</em>
              </h2>
              <p className="mt-4 text-[#7a6a55] leading-relaxed text-sm">
                We seat 18 guests per evening across two sittings. Our
                11-course tasting menu is offered Wednesday through Sunday.
                Private dining available Monday & Tuesday.
              </p>
            </div>

            {/* Hours */}
            <div className="space-y-4">
              <span className="section-label">Hours of Service</span>
              <div className="mt-3 space-y-2">
                {[
                  {
                    day: "Wed — Fri",
                    time: "First Sitting · 6:30 PM",
                  },
                  { day: "", time: "Second Sitting · 9:00 PM" },
                  {
                    day: "Sat — Sun",
                    time: "First Sitting · 6:00 PM",
                  },
                  { day: "", time: "Second Sitting · 8:45 PM" },
                  { day: "Mon — Tue", time: "Private Events Only" },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="flex justify-between border-b border-[#1e1c17] pb-2 text-sm"
                  >
                    <span className="text-[#5a4e3c]">{row.day}</span>
                    <span className="text-[#c4b49a]">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-3">
              <span className="section-label">Contact Directly</span>
              <div className="mt-3 space-y-2">
                <a
                  href="tel:+12125550192"
                  className="flex items-center gap-3 text-[#c4b49a] hover:text-[#e8c175] transition-colors text-sm group"
                >
                  <span className="text-[#c8922a]">✆</span>
                  <span>(212) 555-0192</span>
                </a>
                <a
                  href="mailto:reserve@saffronandsage.com"
                  className="flex items-center gap-3 text-[#c4b49a] hover:text-[#e8c175] transition-colors text-sm"
                >
                  <span className="text-[#c8922a]">✉</span>
                  <span>reserve@saffronandsage.com</span>
                </a>
                <div className="flex items-start gap-3 text-[#c4b49a] text-sm">
                  <span className="text-[#c8922a] mt-0.5">⌖</span>
                  <span>
                    42 Mercer Street, SoHo
                    <br />
                    New York, NY 10013
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" as const }}
            className="lg:col-span-3 bg-[#141210] border border-[#2a251d] p-8 md:p-10"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="text-4xl text-[#c8922a] mb-4">✦</div>
                <h3
                  className="font-serif text-2xl text-[#f0e6d0]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Reservation Requested
                </h3>
                <p className="text-[#7a6a55] max-w-sm mx-auto text-sm leading-relaxed">
                  Thank you, {form.name}. We will confirm your table at{" "}
                  {form.email} within 24 hours. We look forward to welcoming
                  you.
                </p>
                <div className="h-px w-16 bg-[#c8922a] mx-auto mt-6" />
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3
                  className="font-serif text-xl text-[#f0e6d0] mb-6"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Request a Table
                </h3>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="section-label block mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="section-label block mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      required
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="section-label block mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="form-input"
                  />
                </div>

                {/* Date + Time + Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="section-label block mb-2">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                      className="form-input"
                      style={{ colorScheme: "dark" }}
                    />
                  </div>
                  <div>
                    <label className="section-label block mb-2">Sitting</label>
                    <select
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                      className="form-input"
                    >
                      <option value="">Select</option>
                      <option>First Sitting</option>
                      <option>Second Sitting</option>
                    </select>
                  </div>
                  <div>
                    <label className="section-label block mb-2">Guests</label>
                    <select
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      required
                      className="form-input"
                    >
                      <option value="">Guests</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Occasion */}
                <div>
                  <label className="section-label block mb-2">
                    Occasion (optional)
                  </label>
                  <select
                    name="occasion"
                    value={form.occasion}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select an occasion</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Proposal</option>
                    <option>Business Dinner</option>
                    <option>Other Celebration</option>
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="section-label block mb-2">
                    Dietary Notes or Special Requests
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Allergies, dietary preferences, occasion details…"
                    className="form-input resize-none"
                  />
                </div>

                {/* Submit */}
                <button type="submit" className="btn-gold w-full justify-center">
                  <span>Request Reservation</span>
                </button>

                <p className="text-[#3a3028] text-xs text-center">
                  Reservations are confirmed within 24 hours. A credit card
                  number is required to hold your table.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
