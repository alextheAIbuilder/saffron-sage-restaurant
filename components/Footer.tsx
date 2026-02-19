"use client";

import { motion } from "framer-motion";

const footerLinks = {
  Visit: [
    { label: "Location & Directions", href: "#" },
    { label: "Parking Information", href: "#" },
    { label: "Accessibility", href: "#" },
  ],
  Dine: [
    { label: "Tasting Menu", href: "#menu" },
    { label: "Wine Pairings", href: "#menu" },
    { label: "Private Dining", href: "#reservations" },
    { label: "Gift Vouchers", href: "#" },
  ],
  Connect: [
    { label: "Press & Media", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Newsletter", href: "#" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080705] border-t border-[#1e1c17] overflow-hidden">
      {/* Map Section */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        {/* Embedded map — using a styled static embed */}
        <div className="absolute inset-0 bg-[#141210]">
          {/* Custom styled map replacement (no API key needed) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-3">
              {/* Decorative map grid */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(200,146,42,0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(200,146,42,0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: "40px 40px",
                }}
              />
              {/* Streets overlay */}
              <div className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(240,230,208,0.8) 2px, transparent 2px),
                    linear-gradient(90deg, rgba(240,230,208,0.8) 2px, transparent 2px)
                  `,
                  backgroundSize: "120px 80px",
                  backgroundPosition: "20px 15px",
                }}
              />
            </div>
          </div>
          {/* Actual Google Maps embed */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.895555516786!2d-74.00228812346677!3d40.72327823546093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2598d25bb0f73%3A0x4eff6d64dc2bfb21!2sMercer%20St%2C%20New%20York%2C%20NY%2010012!5e0!3m2!1sen!2sus!4v1708000000000!5m2!1sen!2sus&style=feature:all|element:all|saturation:-100&style=feature:poi|visibility:off"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.3) brightness(0.4)", opacity: 0.6 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Saffron & Sage Location"
          />
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080705]/40 via-transparent to-[#080705]/60 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080705] to-transparent pointer-events-none" />

        {/* Location pin card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="bg-[#141210]/95 border border-[#c8922a]/40 backdrop-blur-sm px-6 py-4 text-center shadow-2xl shadow-black/80">
            <div className="text-[#c8922a] text-2xl mb-1">⌖</div>
            <div
              className="font-serif text-[#f0e6d0] text-lg font-semibold"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Saffron & Sage
            </div>
            <div className="text-[#7a6a55] text-xs mt-1">
              42 Mercer Street, SoHo · NYC
            </div>
          </div>
          {/* Pin line */}
          <div className="w-px h-6 bg-[#c8922a] mx-auto" />
          <div className="w-2 h-2 bg-[#c8922a] rounded-full mx-auto" />
        </motion.div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <h3
                className="font-serif text-2xl font-bold text-[#f0e6d0]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Saffron & Sage
              </h3>
              <p className="text-[0.6rem] font-sans tracking-[0.3em] uppercase text-[#c8922a] mt-1">
                A Culinary Sanctuary
              </p>
            </div>
            <p className="text-[#5a4e3c] text-sm leading-relaxed max-w-xs">
              An intimate 18-cover dining experience in SoHo, New York. Where
              ancient spice routes meet contemporary craft.
            </p>
            {/* Social icons */}
            <div className="flex gap-4">
              {["IG", "FB", "TW", "YT"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 border border-[#2a251d] flex items-center justify-center text-[#5a4e3c] text-[0.65rem] font-mono hover:border-[#c8922a] hover:text-[#c8922a] transition-all duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="space-y-4">
              <span className="section-label">{group}</span>
              <ul className="space-y-2 mt-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith("#")) {
                          e.preventDefault();
                          document
                            .querySelector(link.href)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="text-[#5a4e3c] text-sm hover:text-[#c8922a] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-[#1e1c17] pt-10 mb-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p
                className="font-serif text-[#f0e6d0] text-lg font-semibold"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Letters from the Kitchen
              </p>
              <p className="text-[#5a4e3c] text-xs mt-1">
                Seasonal menus, exclusive events, and stories from Chef Amara's
                travels.
              </p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="form-input flex-1 md:w-64 text-sm"
              />
              <button className="btn-gold px-6 py-3 text-[0.65rem] whitespace-nowrap flex-shrink-0">
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1a1815] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[#3a3028] text-xs">
          <p>
            © {year} Saffron & Sage LLC. All rights reserved. A fictional
            restaurant.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#5a4e3c] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#5a4e3c] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-[#5a4e3c] transition-colors">
              Cookie Preferences
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
