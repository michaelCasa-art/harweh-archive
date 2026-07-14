# The Harweh Archive — Starter

A Next.js foundation for the Archive, centered on **The Cube** as a 3D
navigation interface. Every face routes into the Archive; one face is sealed
and never opens (a blueprint non-negotiable).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## What's here
- `/`                     Landing — "Every song is a room."
- `/archive`             The Cube stage + face legend
- `/archive/[face]`      Field Notes · Code Room · Vault · Decode · Timeline
- Sealed 6th face        No route by design; purpose changes over time

## The Cube (`components/Cube.tsx`)
React Three Fiber. Each face is a canvas-drawn stone plate (glyph + title).
Drag to orbit, ambient auto-rotate at rest, hover lights the face gold,
click routes. Face definitions and their narrative meaning live in
`lib/cube.ts` — edit there to re-wire the cube.

## Design tokens (`app/globals.css`)
Charcoal / graphite / stone / bone / muted-gold. Editorial serif display,
mono utility plates, faint film grain. No neon, no gradients — per blueprint.

## Next steps toward the full roadmap
- Add a CMS (Sanity/Payload) with `unlockAt` timestamps for time-based reveals
- Postgres (Supabase/Neon) for the Code Room's permanent Q&A
- Vercel Cron to unlock the `locked` Decode face and hidden pages on schedule
- Wire the sealed face to a future condition

## Note
`optimizeFonts` is disabled so the project builds offline; fonts load via the
`<link>` in `app/layout.tsx` at runtime. Re-enable if you self-host fonts.
