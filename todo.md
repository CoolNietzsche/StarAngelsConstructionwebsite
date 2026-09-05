# Active troubleshooting

- [x] Inspect `vite.config.ts` and current dev-server logs for HMR host/protocol mismatches.
- [x] Apply the smallest Vite HMR/WebSocket configuration change compatible with the managed preview proxy.
- [x] Restart the development server and verify the preview, browser console, and production build.

## Verification note

The managed HTTPS preview now loads at the expected proxy URL, the browser console has no fresh output or HMR failure after navigation, TypeScript checks pass, and the production build completes. The change sets Vite HMR to `wss` on client port `443`, matching the HTTPS preview proxy. A local `127.0.0.1:3000` browser tab may still report a transient close during the managed server restart; that is separate from the reported HTTPS preview path.

## Supplied image integration

- [x] Extract and catalog `optimized_images.zip` without running archive contents.
- [x] Review the available images and map them to hero, services, story, team, and project sections.
- [x] Copy selected assets to the webdev asset directory, upload them, and wire their persistent URLs into the site.
- [x] Rebuild, visually verify representative desktop/mobile sections, and save the published update.

## Multi-page expansion

- [x] Define dedicated routes and content responsibilities for About, Founder, Services, Work, Procurement, Team, FAQ, and Contact.
- [x] Build a shared multi-page shell with consistent navigation, footer, page headers, and CTAs.
- [x] Wire all landing-page links to the appropriate dedicated pages and add route metadata.
- [x] Verify representative desktop/mobile pages, run checks/build, and publish the expanded site.

## cPanel deployment package

- [x] Confirm the production build output and root Apache `.htaccess` configuration.
- [x] Create a ZIP whose root contains the deployment files rather than an enclosing folder.
- [x] Validate the archive contents and provide it with concise cPanel upload instructions.

## Reference-site content extraction

- [x] Inspect `stardemo.paperless.et` and record factual company content, materials, and asset leads.
- [x] Exclude all layout, styling, and visual-direction observations from the reuse inventory.
- [x] Compare the captured content with the current Star Angels site and identify concrete approved-content additions.

## Approved reference-content integration

- [x] Upload the approved Yared Kebede founder portrait to persistent webdev storage.
- [x] Add founder descriptors, team descriptors, project labels, service proof points, and procurement-document detail to the affected pages.
- [x] Verify the updated Founder, Team, Work, Services, and Procurement routes on desktop and mobile, then publish the revision.

## Gallery and project-photo integration

- [x] Add a dedicated Gallery route, navigation links, and an editorial masonry-layout scaffold.
- [x] Inspect the supplied pre-compressed photo archive and record original dimensions, formats, and file sizes without modification.
- [x] Upload the supplied files unchanged to persistent storage and map them to gallery and featured-work placements.
- [x] Verify gallery performance and responsive rendering, then publish the update.

## Finalized About-page content

- [x] Map the supplied finalized About copy to the existing page sections without changing the visual structure.
- [x] Update the founder portrait placement, hero, story, vision, mission, values, statistics, and three-person leadership content.
- [x] Remove the growth timeline and extra leadership placeholders, then verify and publish the revised page.

## Official navbar logos

- [x] Inspect and preserve the supplied white and dark logo variants for web use.
- [x] Upload both logo variants and replace the current navbar mark/wordmark with scroll-state switching.
- [x] Verify logo visibility on dark hero and light scrolled navigation states, then publish the update.

## Verified client testimonials

- [x] Inspect the existing testimonial data and card/carousel rendering.
- [x] Replace the placeholder entries with exactly the four supplied testimonials and no additional testimonial metadata.
- [x] Verify responsive testimonial presentation and publish the content update.

## Latest cPanel deployment package

- [x] Rebuild the current production output and confirm all generated assets and Apache `.htaccess` are present.
- [x] Create a ZIP with deployment files at archive root, including all bundled images and static assets.
- [x] Validate archive integrity and contents, then provide the File Manager-ready ZIP.

## Homepage gallery and leadership refinement

- [x] Upload the five supplied project photos unchanged and map them to a featured homepage photo section.
- [x] Make the homepage hamburger menu match the seven shared inner-page links, including Gallery.
- [x] Add the responsive featured-photo section above Leadership with a link to the dedicated Gallery page.
- [x] Hide the homepage leadership group image, use Yared Kebede's portrait in his card, and replace remaining text placeholders with premium abstract graphics.
- [x] Verify desktop/mobile navigation and the revised homepage sections, then publish the update.

## Leadership content and image-path updates

- [x] Correct Hibat/Hibst to **Hibist Kebede** across the About, Team, and homepage leadership sections.
- [x] Wire up Hibist's portrait slot at the relative path `manus-storage/hibist.jpg` on the About, Team, and homepage leadership sections (actual image file to be supplied and uploaded to that path).
- [x] Change all Birhanu Abate image references to the exact relative path `manus-storage/birhanu.jpg` (actual image file to be supplied and uploaded to that path).
- [x] Rebuild and package a clean relative-path cPanel ZIP (`Star_Angels_cPanel_Upload.zip`).

## Manus-storage cleanup, layout fixes, and roster additions

- [x] Rename `manus-storage/` to `images/`, remove the dead Manus storage-proxy Vite plugin, and restore the real image binaries into source control.
- [x] Fix the homepage "Work in Motion" section using real gallery photos (site access, site team, workforce access, crew on site) in place of missing files.
- [x] Remove the black-and-white filter from team portraits (Home and About leadership cards).
- [x] Standardize Birhanu's and Hibist's portrait crops to Yared's aspect ratio so all leadership photos read at the same scale/framing.
- [x] Add Dawit Eshetu (Construction Manager) to the team roster (Home and Team page).
- [x] Rebuild the uniform team/leadership grid layouts (removed the hand-tuned masonry spans and staggered offsets on Home, Team, and About pages).

## Deployment pipeline

- [x] Set up SSH/rsync deployment from this environment to the `staging.starangelsconstruction.com` cPanel subdomain (`/home/staranfo/staging`), leaving `public_html` untouched.
- [x] Stopped generating the manual cPanel upload ZIP now that direct deploys are in place.

## SEO / AEO plan and implementation ("Structure to Skyline")

Full plan published as an artifact: positioning pivot, hero-image options, and a Now/Next/Later technical roadmap.

- [x] **Now:** fixed the canonical-domain bug (`starangelsconstructionplc.com` → `starangelsconstruction.com`) across index.html, JSON-LD, sitemap, and robots.txt.
- [x] **Now:** per-route Open Graph/Twitter tags now update (previously only title/description/canonical did).
- [x] **Now:** upgraded JSON-LD from generic `LocalBusiness` to `GeneralContractor` (confirmed: Star Angels self-performs structural/civil work), added geo/logo/image/priceRange.
- [x] **Now:** added FAQPage JSON-LD generated from the existing FAQ content (single source of truth).
- [x] **Now:** added `llms.txt`, explicit AI-crawler allow-list in `robots.txt`, `lastmod` in the sitemap.
- [x] **Now:** added a host-based `X-Robots-Tag: noindex` for the staging subdomain so it can't get indexed as duplicate content.
- [x] **Next:** build-time prerendering (`scripts/prerender.mjs`) — every route now serves fully-rendered HTML with correct per-page metadata to non-JS crawlers (GPTBot, ClaudeBot, PerplexityBot, etc.), not just an empty SPA shell.
- [x] **Next:** route-level code-splitting (Home vs. inner pages as separate JS chunks).
- [ ] **Later** (needs company input/action, not just code):
  - [ ] Google Business Profile setup + review generation.
  - [ ] Real social profiles created and wired into `sameAs` schema.
  - [ ] Directory/citation (NAP) consistency pass across Ethiopian business directories and construction associations.
  - [ ] Replace placeholder case studies with real project write-ups (Eagle Hills, Tor-Hailoch, etc.).
  - [ ] Google Search Console + Bing Webmaster Tools setup/verification.
  - [ ] Quarterly spot-check: ask ChatGPT/Claude/Perplexity/Gemini for "construction finishing company Addis Ababa" and iterate.

## Positioning & copy pivot — construction/structural/architectural emphasis

- [x] Planned and presented specific copy for the hero, sub-hero section, and homepage structure before implementing (published as the "Structure to Skyline" plan artifact, SD-08 section).
- [x] Added a new "Structural & Civil Construction" service (first in the list) and resolved the "Structural Cleaning" naming collision by renaming it to "Facade & Structural Maintenance" — done across Home.tsx and InnerPages.tsx service arrays.
- [x] Implemented the chosen headline ("From Foundation to Finish.") plus the eyebrow, closing datum, and hero sub-copy.
- [x] Added the new "Built, Not Just Finished" homepage proof-strip section using real structural site photography (foundation, reinforcement, formwork, concrete) — no new photography needed, renumbered all subsequent homepage section markers.
- [x] Rewrote every other "finishing-only" spot found in the audit: intro section, About story (Home + About page), Vision/Mission, Founder page, Services page intro, Team page intro, Procurement, Contact, and the footer (both Home.tsx's own footer and the shared SiteChrome.tsx footer used by inner pages).
- [x] Updated per-page meta descriptions/titles in SiteChrome.tsx's `pageMeta` to reflect the new service list and positioning.
- [x] Verified and deployed to staging; confirmed via `curl` that the new copy is present in the static prerendered HTML, not just client-rendered.

## Project case study pages

- [x] Built a reusable case-study template (`client/src/pages/ProjectCaseStudy.tsx`), route `/work/:slug`, wired to matching cards on the Work page via `caseStudySlugs`.
- [x] Fixed real bugs found during review: removed the sample-content banner (was overlapping the nav), fixed a pre-existing mobile CSS cascade bug in `.facts-band__grid--three` that also affected the About page's "By the Numbers" section, replaced the borrowed `.about-values__grid` (broke on mobile via an inline style override) with a dedicated `.case-study-story` layout with icons, ghost numbers, and hover treatment, and made sure every section is wrapped in `Reveal` for scroll animation.
- [x] Extracted and matched real client documentation from `/root/sacodebase/testimonial materials/`:
  - **Anbessa Project** and **Piassa** — both real, backed by a Letter of Recommendation from National Premix Construction PLC (Ref NP/COL-56/26, dated 06/04/2026): External Putty & Paint scope, Anbessa 2B+G+12 (Block 2) + Piassa 70/30 Corridor (Blocks A & C), combined contract value ETB 4,046,729.14. Both live with real facts, a real quote (Mikiyas Bezabeh, Acting CEO), and cross-linked to each other.
  - **Eagle Hills Project** remains placeholder/sample content (no matching documentation found) — flagged via code comment only, not a visible banner, per instruction. Do not treat as real before the client confirms.
- [x] Added 4 of the 5 additional documented projects as new named projects with their own real case study pages: Jemo Mall (GAF, 22-day wall renovation & painting), Jemo Gym & SPA (GAF, 14-day LED/electrical/gypsum), Tsega Condominium (G+4 mixed-use, Nifas Silk Lafto Woreda 15, external finishing/painting/electrical/facade lighting — English rendering of the original Amharic certificate), Tiyet Bet Project (OVID Construction, 3-block external painting in 1 month, subcontracted alongside Eagle Construction Finishing). All wired into both the Home page teaser grid and the dedicated Work page, with real facts/quotes/source citations.
- [x] Fixed the underlying cause of two real layout bugs found along the way, not just patched: `.project-card`/`.project-detail-card` used hardcoded `nth-child` span overrides tuned for exactly 7 items (same failure class as the earlier team-grid bug) — converted both to clean uniform 4-column grids (2-col tablet/mobile) so they scale to any project count. Also fixed a "View case study" badge colliding with the location text on narrow mobile cards by moving it to the top-right corner.
- [x] Added Grand Dima Hotel as a new named project with a real case study page (9-day painting/finishing engagement, thank-you letter Ref G/D/H/0059/17, dated 27/12/2024 E.C., English rendering of the original Amharic letter). All 5 documented-but-unmatched projects from the testimonial materials are now used — none left over.

## Social profiles wired

- [x] Facebook (facebook.com/profile.php?id=61594033653971) and Instagram (instagram.com/starangelsconstruction) added to: Home page footer, the shared SiteChrome footer (previously had no social section at all, used by every inner page), the GeneralContractor JSON-LD `sameAs` field, and `llms.txt`.
- [x] Fixed a shared-CSS-class conflict this surfaced: Home.tsx's own footer and SiteChrome's shared footer both use `.footer__grid`, but now need 3 vs. 4 columns respectively — added a `.footer__grid--four` modifier scoped to SiteChrome's footer instead of changing the shared base class.

## Client-facing summary document

- [x] Wrote and delivered `Website-Implementation-Summary.docx`: site structure (11 pages + 8 case studies), what still needs photos/confirmed facts (4 team member photos, 4 unmatched projects, Procurement documentation), SEO/AEO work completed, and what's left for the best possible setup (GBP, directories, Search Console, more case studies).
