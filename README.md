# 🌿 Saffron & Sage — Fine Dining Landing Page

A premium restaurant landing page built to demonstrate $3–5K custom web design quality.

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4** (utility-first, custom design tokens)
- **Framer Motion 12** (scroll animations, parallax, transitions)
- **TypeScript** (strict)
- **Unsplash** (real food/restaurant photography via URL)

## Features

- 🎭 **Dark moody aesthetic** — deep charcoal + warm amber/gold palette
- 🖋️ **Playfair Display + Inter** — classic serif/sans pairing via Google Fonts
- 🏔️ **Parallax hero** — full-bleed Unsplash food photography with scroll parallax
- 📱 **Mobile-first responsive** — every breakpoint considered
- ✨ **Smooth scroll animations** — fade-in-up on all sections, stagger effects
- 🍽️ **Menu filter** — category tabs (All / Starters / Mains / Desserts / Drinks)
- 📅 **Reservation form** — full form with occasion picker, confirmation state
- 🖼️ **Gallery grid** — masonry-style layout with hover reveal
- 💬 **Testimonial carousel** — auto-advancing with dot navigation
- 🗺️ **Map footer** — styled Google Maps embed
- 🌐 **Vercel ready** — one-click deploy

## Sections

1. **Navbar** — Sticky, transparent → opaque on scroll, mobile burger menu
2. **Hero** — Full-bleed parallax image, animated typography, dual CTA
3. **About/Story** — Two-column layout, floating stats card, philosophy pillars
4. **Menu Highlights** — Filterable grid of 8 items with images, tags, pricing
5. **Chef Spotlight** — Full-width parallax background, bio, accolades grid
6. **Gallery** — Responsive masonry grid with hover effects
7. **Reservations** — Split-panel with form and contact info
8. **Testimonials** — Auto-carousel with press logos
9. **Footer** — Styled map, newsletter, sitemap, social links

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd /path/to/01-saffron-sage-restaurant
vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Design System

| Token | Value | Use |
|-------|-------|-----|
| Background | `#0a0906` | Page base |
| Gold | `#c8922a` | Primary accent |
| Gold Light | `#e8c175` | Hover states |
| Cream | `#f0e6d0` | Text primary |
| Surface | `#141210` | Cards, panels |
| Sage | `#7a8c6e` | Secondary accent |

---

*Built as part of the portfolio showcase series. Saffron & Sage is a fictional restaurant.*
