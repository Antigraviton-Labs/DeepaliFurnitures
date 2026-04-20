
# Deepali Furniture Mall — Luxury Single-Page Website

A cinematic, Awwwards-caliber single-page site for a 40+ year legacy furniture brand in Narayangaon, Pune. European luxury aesthetic (Minotti / B&B Italia) rooted in Indian heritage warmth.

## Design System
- **Palette:** Deep Espresso `#2C1A0E`, Walnut `#3B2314`, Dark Parchment `#1A120B` (dark surfaces) · Warm Cream `#F5EDD8`, Soft Linen `#FAF6EF` (light surfaces) · Brushed Gold `#C9A84C`, Antique Brass `#B8860B` (accents) · Off-white `#F0EAD6` and Charcoal `#1C1C1C` text
- **Typography:** Cormorant Garamond (display serif), DM Sans (body), Montserrat uppercase letter-spaced (eyebrow labels)
- **Texture:** CSS noise/grain overlay, subtle wood-grain SVG, radial amber glows — no raster imagery required
- All colors registered as HSL tokens in `index.css`; Tailwind extended with semantic tokens, custom keyframes, font families

## Sections (single page, smooth scroll)
1. **Cinematic Loader** — full-screen dark, animated wordmark, gold progress bar, grain reveal, fade-out at ~2.5s
2. **Sticky Frosted Nav** — Cormorant logo with gold underline, blur-on-scroll, magnetic links, full-screen mobile overlay with staggered link reveal
3. **Hero** — fullscreen parchment-dark, parallax depth layers, golden dust-mote particles, headline "Where Comfort Meets Craftsmanship" splits word-by-word, typewriter subtitle, "Est. 1981 · Narayangaon" floating badge, dual CTAs (Explore Collection, Book a Visit), breathing scroll indicator
4. **Marquee Strip** — infinite gold ticker on dark: "Premium Furniture · Custom Orders · 40+ Years · Handcrafted · Narayangaon's #1 ·"
5. **About Us** — split layout, woodgrain SVG panel, brand story, animated stat counters (40+ Years, 1000+ Customers, 200+ Products)
6. **Product Categories** — bento grid of 6 cards (Living, Bedroom, Dining, Office, Storage, Custom) with gradient backgrounds, SVG icons, hover gradient-shift + Browse CTA
7. **Featured Collection (pinned horizontal scroll)** — "Our Finest Pieces", 8 cards scroll horizontally while page is pinned; converts to vertical stack on mobile; each card: name, wood/material, blurb, Enquire button (WhatsApp deeplink)
8. **Why Choose Us** — dark section, 4 gold-accented cards with SVG icons (Legacy, Custom, Materials, Pricing)
9. **Testimonials** — soft linen background, marquee carousel of reviews with star ratings
10. **Showroom Experience** — cinematic amber radial-glow section, full address, hours, contact, embedded Google Map iframe
11. **Custom Order CTA** — dramatic dark band, "Design Your Dream Space", WhatsApp quote button
12. **Contact** — minimal form (Name, Phone, Product Interest, Message) with animated gold underline focus, loading-state submit (toast confirmation), icon-led contact details
13. **Footer** — centered logo, nav links, Instagram/Facebook icons, "Crafted with pride in Narayangaon since 1981", © 2025, "Designed by Anexus Web Solutions"

## Interaction & Motion
- **Scroll reveals:** Intersection Observer–driven staggered fade-up, alternating slide-in product cards, horizontal text wipe on headings
- **Pinned horizontal scroll** for Featured Collection (sticky + translateX based on scroll progress)
- **Custom cursor:** small gold dot expanding to ring over interactive elements; "DRAG" label inside the pinned scroll zone (desktop only, disabled on touch)
- **Magnetic buttons**, 3D tilt on product cards, image-area zoom on hover, gold underline slide-ins
- **Section curtain transitions** between major dark/light bands
- **Counter animations** on stats when in view
- All motion respects `prefers-reduced-motion`

## Tech Approach (within Lovable stack)
- React + Tailwind + TypeScript (existing stack); lightweight in-house hooks for scroll/observer/parallax/cursor — no GSAP dependency needed
- Google Fonts (Cormorant Garamond, DM Sans, Montserrat) loaded via `index.html`
- All sections built as composable components under `src/components/deepali/`
- Single page rendered at `/` (replaces placeholder `Index.tsx`)
- WhatsApp CTAs link to `https://wa.me/919130146677`
- Contact form submit shows success toast (no backend wired unless requested later)
- Fully responsive (mobile hamburger, stacked layouts, horizontal scroll → vertical grid on mobile)

## Out of Scope (can add later)
- Real backend for contact form / lead capture (Lovable Cloud + email)
- CMS-managed product catalog
- Multi-page routing (product detail pages)
