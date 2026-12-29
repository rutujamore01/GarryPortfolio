# Gaurav More — portfolio

A single-page portfolio for Gaurav Umakant More. It's built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

To check a production build locally:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start            # http://localhost:3000
```

## Edit the content

All résumé-based content lives in one typed file: **`src/content/portfolio.ts`**.

| To change… | Edit |
| --- | --- |
| Name, tagline, intro, location, email | `profile` |
| LinkedIn icon in the header (hidden while `null`) | `profile.linkedinUrl` |
| Menu links and footer text | `nav`, `footerText` |
| The three big results | `headlineResults` |
| Case studies (headline metric, problem, actions, results) | `caseStudies` |
| Jobs, dates, highlights | `experience` |
| Skills (core skills are shown filled) and education | `skillGroups`, `education` |
| Page title and description used for search and social previews | `site` |

The components in `src/components/` only render this data, so you shouldn't need to edit them for content changes. TypeScript flags any field you miss.

Visual tokens (colors and fonts) are in `src/app/globals.css` under `@theme`.

### Replace the texture

The hero and contact sections use `public/textures/green-grain.webp`. The current file is a generated stand-in (`node scripts/generate-texture.mjs`) in the brand forest green, #273F30. To use the supplied texture, first export it as WebP at about 1600px wide and quality 70–80. Save it over that file. If it isn't a seamless tile, change `background-size` in `.surface-texture` (in `globals.css`) to `cover`.

## Farewell scene

The closing dome shows a street. Pedestrians walk past Gaurav's portrait in two lanes: smaller people behind him walking right, larger ones in the foreground walking left.

- **Portrait:** `public/portrait/gaurav-portrait.webp` is a transparent cutout of `Monochrome editorial cartoon portrait.png`. If the illustration changes, run `node scripts/cutout-portrait.mjs` to regenerate it.
- **Pedestrians:** the walkers come from `pedestrian-sprites.zip`. Each PNG holds two walking poses side by side, and the scene alternates between them as each person walks. After changing the zip, run `node scripts/build-street-sprites.mjs` to rebuild `public/street/*.webp`.
- **Who walks where:** the `backLane` and `frontLane` lists in `src/components/farewell.tsx` set each walker's sprite, size, crossing time and stride.
- **Facing direction:** `FACING` in the same file records which way each figure faces in its PNG. The scene flips a sprite only when that differs from its lane's direction. Add an entry there for any new sprite.
- **Playback:** the animation pauses while the footer is off-screen and has a pause button. With reduced motion, the street is shown as a still scene.

## Résumé viewer and download

The Contact section's "View or download résumé" card opens the PDF in an on-page viewer, which uses PDF.js and works on iPhone Safari. Its Download PDF button saves the file as `Gaurav_More_Resume.pdf`. Both use one URL: `profile.resumeUrl` in `src/content/portfolio.ts`, currently `/resume/Gaurav_More_Resume.pdf`.

- To update the résumé, replace `public/resume/Gaurav_More_Resume.pdf`.
- **Privacy:** this copy includes the phone number, and anything in `public/` is downloadable once deployed. Swap in a version without it if you'd rather not publish the number.
- To hide the résumé card, set `resumeUrl` to `null`.

The PDF.js worker is copied into `public/pdfjs/` automatically before `npm run dev` and `npm run build`.

## Create a Vercel preview

```bash
npx vercel login
npx vercel           # creates a private preview deployment and prints its URL
```

Accept the detected Next.js settings, which need no extra configuration. You can also push the repo to GitHub and import it at vercel.com/new; every push then gets a preview URL. Run `npx vercel --prod` only once the preview has been reviewed.

Social preview images use the deployment URL automatically. Vercel sets `VERCEL_URL` and `VERCEL_PROJECT_PRODUCTION_URL`.
