# Star Angels: Company Profile (print)

The company profile is built as code. HTML/CSS pages are rendered to PDF by
Chromium (Playwright), so layout, type and colour match the website's system
and every change is tracked.

## Build

```bash
python3 -I profile/scripts/grade_photos.py   # re-grade site photos (only when photos change)
node profile/scripts/build.mjs               # all documents
node profile/scripts/build.mjs profile       # one document
```

Outputs in `profile/output/`:

| File | Use |
|---|---|
| `profile-print.pdf` | 216 × 303 mm (A4 + 3 mm bleed) for the printer |
| `profile-digital.pdf` | A4 trim, for email and tender uploads |
| `brand-sheet-digital.pdf` | Print brand sheet: logo, colour, type, grid, photography |
| `previews/*.png` | One image per page for review |

## Layout

- `src/styles/print.css`: brand tokens and page mechanics (`.sheet`, `.page`, `.safe`, bleed/trim)
- `src/profile.html`: profile pages (currently the cover, services and Tsega case-study samples)
- `src/brand-sheet.html`: two-page brand sheet
- `assets/photos/`: graded copies of **real** Star Angels site photos only
- `assets/logo/`: logo and SA mark, trimmed. Raster for now; replace with vector masters
- `fonts/`: Barlow Condensed + Manrope (SIL OFL), embedded in every PDF

## Rules

- Real projects, people and photos only. No AI or stock imagery presented as Star Angels work.
- Unconfirmed facts use the `.tbc` marker and are never invented.
- One red: `#DC000F` (from the logo).
