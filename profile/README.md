# Star Angels: Company Profile (print)

The company profile is built as code. HTML/CSS pages are rendered to PDF by
Chromium (Playwright), so layout, type and colour match the website's system
and every change is tracked.

## Build

```bash
python3 -I profile/scripts/grade_photos.py   # re-grade photos from profile/source/ (only when photos change)
node profile/scripts/build.mjs               # all documents
node profile/scripts/build.mjs profile       # one document
```

Outputs in `profile/output/`:

| File | Use |
|---|---|
| `profile-print.pdf` | 216 × 303 mm (A4 + 3 mm bleed) for the printer. ~40 MB, so not committed: build it locally |
| `profile-digital.pdf` | A4 trim, for email and tender uploads |
| `brand-sheet-digital.pdf` | Print brand sheet: logo, colour, type, grid, photography |
| `previews/*.jpg` | One image per page for review (full-size PNGs are generated but not committed) |

## Layout

- `src/styles/print.css`: brand tokens and page mechanics (`.sheet`, `.page`, `.safe`, bleed/trim)
- `src/profile.html`: the 20-page profile (saddle-stitch friendly: a multiple of 4)
- `src/brand-sheet.html`: three-page brand sheet (identity & colour, type & layout, photography & application)
- `assets/photos/`: graded copies of **real** Star Angels photos for print (2800 px); `assets/photos-web/` is the 1500 px set the digital PDF uses
- `source/`: camera originals the grading script reads. Git-ignored; unpack the client's project archive here (one folder per project) plus `source/website/` portraits
- `assets/logo/`: logo and SA mark, trimmed. Raster for now; replace with vector masters
- `fonts/`: Barlow Condensed + Manrope (SIL OFL), embedded in every PDF

## Rules

- Real projects, people and photos only. No AI or stock imagery presented as Star Angels work.
- Unconfirmed facts use the `.tbc` marker and are never invented.
- One red: `#DC000F` (from the logo), used boldly: full red fields, tabs and the emphasis word in each headline. Never the website's `#F05A3C`.
- The Angle: every photo cut, band and tab leans 12°, the slant of the wordmark (lean = 0.2126 × height). Classes `.cut-r/.cut-l` (`--lean`) and `.cut-t/.cut-b` (`--rise`) in `print.css`.
- Ink, Paper and Red grounds alternate through the document; headlines are Barlow Condensed ExtraBold with one phrase in ExtraBold Italic (`<em>`).
- Each photo appears once in the profile; portraits share one 3:4 monochrome crop.
