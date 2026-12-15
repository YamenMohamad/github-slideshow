---
name: motion-website
description: Build an animated, interactive landing page (React + Vite + Tailwind v4 + Motion) from a description or by rebuilding an existing website, verify it with screenshots, and deliver it as a private artifact (Netlify only when asked). Use when the user asks for a "موقع موشن", motion/animated website, interactive landing page, or to redo their existing site with animations.
---

# Motion website

Workflow used to build `nour-site` and `hasan-site` in this repo. Follow the steps in order.

## 1. Collect the content

- **From a description:** ask for name, what they do, audience, services, contact, colours and mood. If they give only a name and what they do, build a first version with sample content and say so once on the page and in chat.
- **From an existing URL:** most sites are SPAs, so `curl` returns an empty shell. Render with Playwright instead and extract:
  - `document.body.innerText` (all text), every `<a>` href, `<img>` src/alt, body colours and font family.
  - Accordions/FAQ: click each item **one at a time** and read its answer (often only one stays open).
  - Images that are `data:` URIs can be decoded and saved. Images on other hosts may be blocked by the session's network: say which ones are missing, don't replace them.
  - Script: `scripts/read-site.cjs <url> <outdir>`.
- If the session's network refuses the site, use `get_environment` and then `update_environment` or `create_environment` with that exact host (never wildcard).
- **Never invent** testimonials, numbers, credentials or prices. Use only what the user or the site gives.

## 2. Scaffold

```bash
npm create vite@latest <name> -- --template react
cd <name> && npm install && npm install motion tailwindcss @tailwindcss/vite
```

`vite.config.js`:
```js
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
export default defineConfig({
  base: './',                         // relative paths → works as an artifact and on Netlify
  plugins: [react(), tailwindcss()],
  build: { assetsInlineLimit: 0 },    // images as real files
})
```

- Remove the template's `App.css`, `src/assets/*` and `public/icons.svg`.
- `index.html`: correct `lang`/`dir` (Arabic-only page → `lang="ar" dir="rtl"`), `<title>`, `<meta name="description">`, `<meta name="claude:search">` (2–4 sentences describing the page), Google Fonts `<link>`.
- `src/index.css`: `@import "tailwindcss";` plus an `@theme { --color-…; --font-… }` block with the brand tokens. Put `overflow-x: clip` on **both** `html` and `body` (big blurred glows otherwise cause sideways scrolling on phones).

## 3. Design

- Keep the brand: its colours, fonts, voice and language mix. For a bilingual page, use an `.ar` class (`direction: rtl; unicode-bidi: isolate;` + Arabic font) for the Arabic lines.
- Typical sections: announcement bar → sticky header (blurs after scroll, mobile menu) → hero with one strong picture → facts strip → offers/cards → steps → prices → feature/interactive block → quote band → about with counters → FAQ → call-to-action → footer with all real links.
- Wrap the app in `<MotionConfig reducedMotion="user">` so motion stops for people who prefer less.
- Motion patterns (code in `references/patterns.md`): scroll progress bar, staggered `whileInView` reveals, magnetic buttons, word-by-word / strike-through headline, rotating captions with `AnimatePresence`, 3D tilt card, parallax via `useScroll` + `useTransform`, scroll-filled timeline line, count-up numbers, accordion with height animation, shake-on-wrong quiz, scroll-linked marquee.
- Keep motion short (0.3–0.9 s, ease `[0.22, 1, 0.36, 1]`) and use `viewport={{ once: true }}` for reveals.

## 4. Verify

```bash
npm run build && npx oxlint src
npx vite preview --port 4173 &   # then:
node .claude/skills/motion-website/scripts/screenshot.cjs http://localhost:4173 <outdir> <id1,id2,...>
```
The script prints console errors and the mobile `scrollWidth` (must equal 390). Look at the hero, one middle section and the mobile shot, then fix layout issues (wrapping buttons, overflow) before delivering.

## 5. Deliver

- **Default: a private artifact.** Publish every file in `dist/` with `publish_files` (`as` = path relative to `dist`). Read the artifacts `guide` (pages topic) first in a new session.
- Artifact limits: remote images don't load (ship them as files); forms can't submit; `mailto:` is unreliable. Point the full-function features (real forms, quizzes, logins) to the live site and say so.
- **Netlify only when the user asks.** Add `netlify.toml` (`command = "npm run build"`, `publish = "dist"`), create the project, then run the deploy command the Netlify tool returns. Remember that a Netlify site is public.
- Commit the source to the working branch (not `dist`, `node_modules`, `.netlify`).
- Report in the user's language: the link, what is on the page, what's missing or links out, and anything you changed outside the code (environments, deploys).
