# AARTI JEWELLERS — Luxury Frontend

A multi-page, frontend-only Next.js experience for AARTI JEWELLERS. Built with Next.js App Router, React, TypeScript, CSS design tokens and local sample catalogue data.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- npm 10+

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Included experience
- Homepage, brand story, craftsmanship, contact, journal, FAQs and custom design studio
- Collection pages (gold, diamond, silver, bridal, men's, daily wear, new arrivals, best sellers)
- Product detail pages with image gallery, variants, quantity and add-to-bag
- Client-side search, sorting, price/category filters, wishlist and shopping bag
- Responsive navigation, mobile menu, newsletter UI and enquiry links

## Important scope notes
This is a frontend-only implementation. Catalogue entries, prices, testimonials and stock labels are illustrative sample content and must be replaced with client-approved information. Wishlist and bag state use browser localStorage. There is no backend, database, admin panel, authentication, inventory sync, payment gateway, order processing, live gold rate feed or server-side form submission. Contact and WhatsApp links need verified client details before launch.

## Brand assets
The supplied original 1080×1080 AARTI JEWELLERS logo is preserved at `public/brand/aarti-jewellers-original.png`. It is displayed without redrawing or altering the artwork.

## Typography & visual system
- Cormorant Garamond: primary headings
- Bodoni Moda: editorial/collection accents
- Manrope: body, navigation, buttons and product UI
- Palette: Midnight Navy `#101E2D`, Antique Gold `#C49A50`, Ivory `#F5F0E7`, Charcoal `#252321`
- Central responsive type scale and spacing tokens live in `src/app/globals.css`.

## Before production launch
Replace sample product imagery/content with licensed brand photography, confirm store address/phone/email, verify legal copy and policies, and test all external contact destinations.
