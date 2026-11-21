# Jerrick Austin Manuel G — Portfolio

Interactive portfolio built with React + Vite and components from [React Bits](https://reactbits.dev).

```bash
npm install
npm run dev      # http://localhost:5173/jerrick-portfolio/
npm run build    # output in dist/ (deployed to GitHub Pages by .github/workflows/deploy.yml)
```

## Where things live

- `src/data.js` — all content: profile, stats, skills, projects, wins, gallery captions, education.
- `src/rooms/` — one file per full-screen room (Intro → Transition → Home, Profiles, Work, Experiments,
  Milestones, Credentials, Contact). Rooms switch via the dock and the URL hash (`#work`, `#credentials`, …).
- `src/rb/` — React Bits components (Galaxy, SplitText, RotatingText, ProfileCard, TiltedCard, ScrollReveal,
  ScrollVelocity, CountUp, SpotlightCard, LogoLoop, Stack, DomeGallery, Masonry, Dock, ClickSpark, …).
- `public/gallery/` — web-optimised photos (`.webp`) plus the ID-badge art (`id-front`, `id-back`). Originals stay in `jerr images/`.
- `public/certs/` — page 1 of each certificate PDF in `cert/`, rendered to `.webp`. Listed in `credentials` in `src/data.js`.

## Adding a gallery photo

1. Drop a `.webp` (≈1600px on the long side) into `public/gallery/`, e.g. `my-new-win.webp`.
2. Add `{ id: 'my-new-win', cat: 'Wins', title: '…', description: '…' }` to `gallery` in `src/data.js`.
   Categories: `Wins`, `Stage`, `Building`, `Crew`, `Me`.
