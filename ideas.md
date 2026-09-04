# Star Angels — Design Direction

## Three stylistic approaches considered

### Theme Name: Tectonic Editorial
**Very Brief Intro:** An architectural editorial system that treats the website like a beautifully composed project dossier: graphite fields, warm mineral whites, disciplined geometry, and one unmistakable ember accent. It feels premium, credible, and slightly unexpected without turning the construction story into a tech cliché.

**Probability:** 0.07

### Theme Name: Sunlit Structure
**Very Brief Intro:** A bright, photographic direction built around high-key daylight, pale concrete, sky blue, and crisp orange markers. It would feel open, optimistic, and direct, with a lighter emotional register for a broad commercial audience.

**Probability:** 0.04

### Theme Name: Nightline Precision
**Very Brief Intro:** A restrained dark-mode system inspired by a city seen from a tower at dusk, pairing near-black surfaces with thin luminous wayfinding lines and restrained warm highlights. It would feel cinematic and confident, but demands extra care on slower mobile connections.

**Probability:** 0.08

## Selected direction: Tectonic Editorial

### Design Movement
Contemporary architectural editorialism with Swiss modernist discipline. The visual language borrows the confidence of a premium architecture monograph: strong typographic scale, generous negative space, visible structure, and an insistence that every detail has a job.

### Core Principles
1. **Structure is visible.** Hairline rules, small coordinate labels, section numbers, and measured spacing make the page feel engineered rather than decorated.
2. **Photography carries the emotion.** Large, cinematic building and facade imagery does the selling; copy frames the work without competing with it.
3. **Warmth is earned, not sprayed.** The orange-red accent appears as a decisive construction mark, not a gradient or a repeated decorative fill.
4. **Proof over performance.** Procurement-ready clarity, exact facts, and explicit placeholders build confidence with both clients and tender evaluators.

### Color Philosophy
The primary field is **graphite** (#17191B), chosen to make facade imagery and white typography feel architectural and high-contrast. **Warm mineral** (#E9E5DE) keeps the experience tactile and editorial instead of sterile. **Ember orange** (#F05A3C) refines the provided #F55733 into a slightly more grounded signal color for CTAs, rules, and wayfinding. Soft steel (#9AA0A4) supports metadata and labels without muddying hierarchy.

### Layout Paradigm
An asymmetric, editorial “project sheet” composition. A persistent left-side vertical index on larger screens anchors the page while content moves through offset columns, oversized numerals, and occasional full-bleed imagery. On mobile, the index compresses into a top utility strip and the hierarchy becomes a deliberate vertical procession rather than a centered card stack.

### Signature Elements
- A **vertical “SA / 01” index rail** that behaves like a drawing-sheet registration mark.
- **Orange survey ticks and coordinate labels** that frame key facts and image crops.
- **Split headline blocks** where oversized display type meets smaller engineering notes and short editorial paragraphs.

### Interaction Philosophy
Interactions should feel like handling a well-made physical dossier: surfaces settle, links draw their underline, image crops breathe on hover, and buttons respond with a short, weighted slide. No interaction should obscure information or force the visitor to wait.

### Animation
Use a consistent 500–700ms editorial ease for page-load and section reveals, with 40–70ms per-item staggering. Hero imagery enters with a subtle scale from 1.04 to 1.0 and an offset mask; metadata slides a few pixels rather than bouncing. Counters animate only when they enter view. Parallax is limited to hero media and selected editorial photography, using transform only. The marquee pauses on hover and disables under reduced motion. Mobile reduces travel distance and stagger count while preserving hierarchy.

### Typography System
Use **Barlow Condensed** for high-impact display headlines and numerical proof points, with **Manrope** for body copy, labels, navigation, and forms. Display headlines are uppercase or title case with tight leading and measured letter spacing; body copy uses 16–18px with a 1.6 line-height; metadata is 11–12px, uppercase, with generous tracking. The system avoids Inter and avoids decorative serif clichés.

### Brand Essence
**Star Angels makes high-rise buildings feel complete — for owners, developers, and evaluators who care what lasts after the scaffolding comes down.**

Personality adjectives: **precise, composed, quietly ambitious**.

### Brand Voice
Headlines are declarative and visual. CTAs are direct, useful, and confident. Microcopy is calm and specific, never salesy or inflated.

Example lines:
- “The shine on the building is never an afterthought.”
- “Bring us the facade that needs finishing.”

### Wordmark & Logo
The mark is a compact five-point star built from tapered vertical planes, with one point extended downward like a tower datum. It can sit beside a custom all-caps wordmark with a narrow cut through the “A” to echo a survey line. The symbol must work in one color, in reverse, and at favicon scale without relying on text.

### Signature Brand Color
**Ember orange — #F05A3C.** It is the color of the final mark on a drawing, the signal on a lift, and the small human decision that makes a large structure feel finished.

## Content and integrity decisions

The site will use every confirmed fact exactly as supplied. Draft descriptions may be polished without changing meaning. Project details, credentials, bios, portraits, testimonials, social links, and case-study photography remain visibly marked as placeholders rather than being invented.

## Implementation notes

The experience will be a single-page static React site with semantic landmarks, anchor navigation, CSS-first motion, lightweight Framer Motion usage for viewport reveals, reduced-motion fallbacks, a mailto contact path, click-to-call links, WhatsApp CTAs, map embed, metadata, sitemap, robots rules, favicons, and a cPanel-ready Apache configuration.
