# Cinthia Terceros · portfolio

A static Next.js portfolio built with React, TypeScript, and Tailwind CSS.

## Local preview

Use Node.js 24 and npm.

```sh
npm ci
npm run dev -- --port 3140
```

Open [http://127.0.0.1:3140](http://127.0.0.1:3140).

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The browser tests use the running local preview. To run against another local server, set `PLAYWRIGHT_BASE_URL`. To test with an existing Chrome installation, set `PLAYWRIGHT_CHROME_PATH` to its executable.

`npm run build` writes the GitHub Pages-compatible static site to `out/`. The export includes `.nojekyll` and assumes the site is hosted at the root of the account’s GitHub Pages domain.

## Content and assets

- Profile, skills, projects, and experience are in [src/lib/content.ts](src/lib/content.ts). Research narratives and citation links are in [src/components/Research.tsx](src/components/Research.tsx).
- The intro uses Cinthia’s approved clip and artwork. Its WebM adds a background alpha matte, and MP4 provides a compatible fallback. Both preserve the source’s 360-pixel frame height. Its captions and transcript use the words spoken in the supplied clip.
- The HomeCrew preview is derived from the [project’s published media](https://github.com/ferchitp/homecrew/blob/main/docs/media/hero.png). The Sentra chart is from the [research repository](https://github.com/ferchitp/Sentra/blob/main/research/report/figures/02-owasp-metrics.svg). The Clariva image shows two figures from the [published research manuscript](https://clariva-lab.pages.dev/assets/clariva-manuscript.pdf).
- Inter Tight, Instrument Serif, and JetBrains Mono are self-hosted. Their SIL Open Font License notices ship with the source packages and are available in [public/font-licenses](public/font-licenses).
- Skill inspector icons come from [Simple Icons](https://simpleicons.org/) and include their [CC0 notice](public/skill-marks/LICENSE.txt). The technology marks identify the corresponding tools.
- The public résumé is a reviewed copy of the one-page résumé, with limited PDF metadata and normalized profile links.
