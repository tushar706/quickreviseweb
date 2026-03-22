# QuickRevise — Frontend (Next.js)

Student-facing platform with SEO-optimized pages for GATE engineering notes.

## Tech Stack
- **Next.js 14** — App Router, SSG
- **React 18** — Client components for interactivity
- **Vercel** — Deployment

## URL Structure
```
/                            → Homepage (branch selection)
/cs                          → CS/IT branch page
/cs/algorithms-data-structures → Subject page with chapter list
/cs/algorithms-data-structures/chapter-1 → Reader page (SSG)
```

## Setup

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build & Deploy

```bash
# Local build
npm run build
npm start

# Vercel (automatic on push)
# Connect GitHub repo on vercel.com → auto-deploy
```

## Connecting Spring Boot API

When your Spring Boot backend is ready, replace mock data in:
- `src/data/content.js` — Article content
- `src/data/index.js`   — Branch/Subject/Chapter structure

Example:
```js
// src/data/content.js
export async function getContent(branchId, subject, chapter) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/articles?branch=${branchId}&subject=${subject}&chapter=${chapter}`)
  return res.json()
}
```

## Environment Variables
```
NEXT_PUBLIC_API_URL=https://api.quickrevise.in
```

## Project Structure
```
src/
├── app/
│   ├── layout.jsx              ← Root layout + fonts + metadata
│   ├── page.jsx                ← Homepage (SSG)
│   ├── globals.css
│   ├── not-found.jsx
│   └── [branch]/
│       ├── page.jsx            ← Branch page (SSG)
│       └── [subject]/
│           ├── page.jsx        ← Subject/chapter list (SSG)
│           └── [chapter]/
│               └── page.jsx    ← Reader page (SSG)
├── components/
│   ├── ui/
│   │   ├── Navbar.jsx          ← Server component
│   │   ├── NavClient.jsx       ← Client — dropdown, mobile menu
│   │   └── Footer.jsx
│   └── reader/
│       └── ReaderClient.jsx    ← Full reader UI (client)
└── data/
    ├── index.js                ← Branches, subjects, chapters, helpers
    └── content.js              ← Article content (replace with API)
```
