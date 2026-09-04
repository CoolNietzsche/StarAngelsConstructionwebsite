# Star Angels Website

This project is a static React 19 website for **Star Angels Construction PLC**, a high-rise construction finishing specialist based on Bole Road in Addis Ababa, Ethiopia. It is designed as a photography-led, procurement-ready one-page marketing site with a restrained architectural editorial system.

## Stack

The site uses React 19, Vite, Tailwind CSS 4, Framer Motion, Lucide icons, and Google Fonts (`Barlow Condensed` plus `Manrope`). It remains frontend-only and does not fabricate a backend. The contact form opens a prefilled email draft to `starangelsconstructionplc@gmail.com`; direct-call and WhatsApp links are also provided.

## Run locally

```bash
pnpm install
pnpm dev
```

## Build the static export

```bash
pnpm build
```

The Vite output is available in `dist/public`. Copy the contents of that directory to the Apache/cPanel document root. The included `client/public/.htaccess` is copied into the build and handles HTTPS redirection, SPA fallback, compression, and cache headers.

## Editing content

The page content is organized near the top of `client/src/pages/Home.tsx` in the `services`, `process`, `projects`, `team`, and `faqs` arrays. Confirmed company facts, contact details, and narrative copy are rendered directly in the page sections. Visual tokens and responsive layout rules live in `client/src/index.css`.

## Placeholder register

The following items are intentionally marked as placeholders because the supplied brief did not confirm them: project-specific photography and case-study details, individual portraits for Meskerem Kebede and Meron Yeshiwond, registration and trade-license numbers, safety certification details, insurance coverage details, references, client testimonials, social URLs, and the optional early-project turning point in the founder story.

The contact map currently points to a Google Maps search for Bole Road, Addis Ababa. Replace the canonical URL and JSON-LD URL in `client/index.html` when the final public domain is confirmed.
