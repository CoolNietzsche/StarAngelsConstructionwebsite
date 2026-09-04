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

- [ ] Correct Hibat to **Hibist Kebede** across the About and leadership sections.
- [ ] Upload and integrate Hibist's supplied portrait.
- [ ] Change all Birhanu Abate image references to the exact relative path `manus-storage/birhanu.jpg`.
- [ ] Rebuild and package a clean relative-path cPanel ZIP.
