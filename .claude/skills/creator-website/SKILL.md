---
name: creator-website
description: Build a premium bilingual (Arabic RTL + English) personal-brand website for a coach, trainer or content creator that replaces their link-in-bio page, with motion, photo backgrounds, collapsible forms, a before/after results slider and sponsor links, published as a claude.ai artifact (and optionally Netlify). Use when someone asks for a website for an influencer, coach, trainer or creator, gives an Instagram/TikTok account or link-in-bio to turn into a site, asks to "do the same as Maria Mars's site", or asks to add motion, photos or sections to such a site.
---

# Creator website (the Marslume method)

A one-page site that turns a creator's link-in-bio into a real brand home: who she is,
what she sells (coaching, course), proof (transformations), and her sponsor links.
Built as one `index.html` plus an `img/` folder, published as an artifact.

## 1. Gather first (ask only what's missing)

- Name, brand name, handle(s), follower count, languages, certifications.
- Offers: coaching packages, course (name, length, weekly plan), free lead magnet.
- Links: sponsors + discount codes, socials, collaboration email.
- Photos: hero, philosophy, course, about. Screenshots from Instagram are fine (see §5).
- Dialect: write Arabic copy in the creator's own dialect (Levantine for Maria: "بتحبي حالك", "هلق").

Never invent results, testimonials, prices or credentials. Unknowns get a visible,
marked placeholder (`<p class="note">مكان مؤقت: ...</p>`).

## 2. Page structure (in this order)

1. **Sticky nav**: logo wordmark (spaced Jost caps), section links, `EN/عربي` toggle, "قدّمي/Apply" button, scroll-progress line.
2. **Hero** (`header.hero.dark`): one full-bleed photo as background, dark aubergine gradient from the bottom, text on the lower part: label, big light H1, intro, intro2 with a **shimmering purple highlight** on the key phrase, 3 buttons (work with me / products I recommend → `#favs` / courses → `#course`), 3 stats (counter animates).
   On mobile the photo must stay visible: `padding-top:60svh`, background box `height:82svh`, gradient fades into the section colour.
3. **Philosophy** (`#why`, dark): photo background like the hero, quote revealed word-by-word on scroll, three pillars.
4. **Results** (`#results`): horizontal scroll-snap row of before/after compare sliders (range input + clip-path), prev/next buttons. Empty placeholders until real client photos with consent.
5. **Coaching packages**: 3 columns, the middle one dark and "most chosen". Prices "after consultation" unless given.
6. **Application** (`#apply`): the form is **closed** behind one big "ابدئي طلب الكوتشينغ +" button; opens on click (+ rotates to ×); any `a[href="#apply"]` opens it; package buttons preselect the format radio. Netlify Forms attributes (`data-netlify`, honeypot) so it works once deployed; in the artifact viewer it shows a "preview only" notice.
7. **Course** (`#course`, dark): photo, name, short pitch visible; details (numbers, week-by-week, includes, waitlist) **closed** behind "شوفي تفاصيل الكورس +".
8. **Free guide** (optional, remove if the user asks).
9. **About** (`#about`): one portrait, label "عنّي", bio, facts row.
10. **Favorites/sponsors** (`#favs`): product photo cards, discount code chip, outbound links.
11. **Footer** (dark): sign-off line, socials, collaboration email.

## 3. Design system

- Colours: ivory `#f6f2ec` / aubergine `#2a1838` / lilac `#c4b0e6`, with `light-dark()` night values.
- Fonts (Google): Alexandria (display AR), IBM Plex Sans Arabic (body AR), Jost (EN + logo).
- Hairline rules, square buttons, no cards with shadows, no emoji icons.
- Bilingual: every string is `<span lang="ar">…</span><span lang="en">…</span>`; CSS hides the other
  language; the toggle sets `html[lang][dir]` and remembers it in localStorage.
- Fixed physical placement where the user asks for "left/right" (use `left/right`, not logical props).

Copy-ready CSS/JS for every component is in `references/components.md`.

## 4. Motion recipe

All motion lives behind `html.mo`, which JS adds only if `prefers-reduced-motion` is off.
- `.rv` → fade + rise 32px, staggered per parent with `--dl`, triggered by one IntersectionObserver.
- `.rvp` → photo wipe (`clip-path: inset(100% 0 0 0)` → `inset(-80px)`), image settles from scale 1.35 to 1.12.
- Parallax: images get `translate: 0 var(--py)` updated in one rAF scroll loop.
- Section label line draws in; nav hides on scroll down; progress bar under nav.
- Hero runs on load (double rAF); follower counter eases up.
- Highlight phrase: gradient text with `background-clip:text`, moving shine, glow pulse, shimmering underline.
- Images that carry an overlay (e.g. a name band) opt out of scale/parallax so the overlay stays aligned.

## 5. Photo pipeline (Instagram screenshots)

Use `scripts/clean_screenshot.py` (OpenCV; `pip install opencv-python-headless`):
- Crops away Instagram chrome (status bar, account row, like bar).
- Removes the white caption text by finding small white letter blobs (two thresholds), dilating
  to cover the dark outline, and inpainting; copies clean patches over bubbles/mute icons.
- Always look at a zoomed before/after crop. If the caption sat over the body and the result
  is smudged, don't fight it: cover the area with a designed band (course name on a blurred
  aubergine strip) and lock the image's aspect ratio so the band stays over the same spot.
- Ask for the original photo/video frame when quality matters.

## 6. Publishing

- First publish: write `index.html` + `img/*` to a folder, `publish_files` with title and icon.
- Changes: `edit_version` with exact `old_text` snippets; add images with `publish_files` (patch mode),
  remove unused ones with `remove`.
- On a 409 conflict: `read_artifact` again, keep the other edits, redo yours on the live version.
- Update the `claude:search` meta whenever the page changes.
- Netlify: only after the user confirms (it makes the site public); create a site and deploy the same files; the application form then collects submissions.
- After each change, tell the user what changed and ask them to check on their phone; say plainly
  that you did not view it in a browser if you didn't.
