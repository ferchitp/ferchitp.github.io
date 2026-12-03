# Cinthia Terceros

**Software engineering and AI · Computer Science at Virginia Tech**

[**View my portfolio**](https://ferchitp.github.io/) · [Download my résumé](https://ferchitp.github.io/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/cinthia-terceros26/)

[![Portfolio homepage with the illustrated character and Software Engineering & AI headline](.github/portfolio-preview.webp)](https://ferchitp.github.io/)

I’m a Virginia Tech computer science senior with a mathematics minor. My independent research explores AI-assisted software security and vision-language model reliability. I also build applications for campus accessibility, personal safety, and home inspections.

### Selected work

| Project | What I built or studied |
| --- | --- |
| [Sentra](https://github.com/ferchitp/Sentra) | A software security analyzer and an exploratory evaluation of Bandit, an LLM reviewer, and their combined results. |
| [Clariva](https://github.com/ferchitp/clariva-showcase) | A study of how image degradation and misleading cues affect vision-language models, with an interactive research dashboard. |
| [HomeCrew](https://github.com/ferchitp/homecrew) | A multimodal home inspection assistant that earned third place at the Google Developer Groups Virginia Tech Hackathon. |

### How I built the site

I built this portfolio with Next.js, React, TypeScript, and Tailwind CSS. The site runs as a static export on GitHub Pages. The introduction uses a captioned video with playback controls, and the developer ID, skill filters, and project gallery support keyboard navigation. The static export passed 15 Playwright tests across desktop, tablet, and mobile.

<details>
<summary>Development and asset credits</summary>

Use Node.js 24 and npm.

```sh
npm ci
npm run dev -- --port 3140
```

Open [the local preview](http://127.0.0.1:3140/).

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Keep the local preview running for the browser tests. Set `PLAYWRIGHT_BASE_URL` to test another server or `PLAYWRIGHT_CHROME_PATH` to use an installed Chrome executable. The GitHub Pages export is written to `out/` and includes `.nojekyll`.

Portfolio content lives in [content.ts](src/lib/content.ts), with research details and sources in [Research.tsx](src/components/Research.tsx). Research and project imagery comes from the [Sentra report figure](https://github.com/ferchitp/Sentra/blob/main/research/report/figures/02-owasp-metrics.svg), [Clariva manuscript](https://clariva-lab.pages.dev/assets/clariva-manuscript.pdf), and [HomeCrew project media](https://github.com/ferchitp/homecrew/blob/main/docs/media/hero.png). The hero uses approved character artwork and the original recorded audio. See the [font licenses](public/font-licenses) and [Simple Icons license](public/skill-marks/LICENSE.txt) for third-party asset credits.

</details>
