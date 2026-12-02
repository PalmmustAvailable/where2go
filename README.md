# Elsewhere Thailand — Travel & Lifestyle

A responsive bilingual (Thai / English) travel editorial frontend built with React, Vite, Tailwind CSS and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Included interactions

- Instant TH / EN language switching with React Context (default: English)
- Responsive mobile navigation
- Expandable header search and live article filtering
- Region / mood filter pills
- Bookmark toggles on story cards
- Dismissible travel alert
- Newsletter email validation and success state (frontend demo only)
- Hero feature image selector
- Responsive editorial Bento layout and mobile card stacking

## Content and integration notes

- Bilingual mock content lives in `src/data.js` and is structured by locale.
- Story and hero photography currently uses remote Unsplash image URLs. For production, replace these with licensed/local optimized assets.
- The newsletter form is client-side only. Connect it to your email platform or backend endpoint before launch.
- Search currently filters the visible article feed; connect a search API/CMS for full-site search.
- Dates and travel notices are editorial mock content. Verify live travel advisories and visa details with official sources before publishing.
