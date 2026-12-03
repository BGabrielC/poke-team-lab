# Pokémon Team Coverage Lab

A bilingual (EN/ES) tool to build a team of six Pokémon and analyse its **type coverage** and **stats**. Built with Next.js and deployed on Vercel. No database and no API key required.

## Features

- **Team builder** — pick up to six Pokémon from the national dex (searchable, ids 1–1025) with animated showdown sprites and type badges.
- **Defensive heatmap** — how each team member takes all 18 attacking types, with multipliers (×4, ×2, ×½, ×¼, 0) and a per-type weak count.
- **Threat summary** — shared weaknesses (two or more members weak) and types nobody resists.
- **Offensive coverage** — the best damage the team's types can deal to each defending type, split into covered / neutral / resisted / none.
- **Team stats** — average base stats as a radar chart, plus average BST.
- **Shareable teams** — the team is encoded in the URL (`?team=25,6,9`) and rendered as an Open Graph image for link previews.
- **Bilingual** EN/ES and light/dark/system themes.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui (Base UI)
- Recharts + Motion
- Biome for linting and formatting, Vitest for tests

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script              | Description                    |
| ------------------- | ------------------------------ |
| `npm run dev`       | Development server             |
| `npm run build`     | Production build               |
| `npm run start`     | Production server              |
| `npm run typecheck` | Type checking (`tsc --noEmit`) |
| `npm run lint`      | Biome check                    |
| `npm run format`    | Biome format (write)           |
| `npm test`          | Run tests once (Vitest)        |

## Architecture

- `src/app/page.tsx` — server component: loads the type chart and the Pokémon index, restores the team from `?team=` and renders `Lab`.
- `src/app/api/pokemon/[id]/route.ts` — cached proxy for a single Pokémon (types, stats, sprites, cry).
- `src/app/api/og/route.tsx` — generates the team Open Graph image with `next/og`.
- `src/components` — UI. `Lab` owns the state; `TeamSlot`, `PokemonPicker`, `DefenseHeatmap`, `ThreatSummary`, `OffenseStrip`, `StatsRadar` and `ShareTeam` are the feature blocks.
- `src/lib` — `pokeapi.ts` (server fetchers), `typeChart.ts` (type effectiveness maths), `team.ts` (URL encode/decode), `pokemon.ts`, `typeColors.ts`, `format.ts`, `i18n/`.

## Data source and caching

Data comes from [PokéAPI](https://pokeapi.co), which needs no key. Type matchups are derived from the `/type` endpoints and cached for 24h. Sprites are served from the PokeAPI sprites repository (animated showdown GIFs, pixel sprites and official artwork).

## Deploy on Vercel

Push the repository and import it on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the production URL so Open Graph images resolve. No other environment variables are needed.

## Disclaimer

Pokémon and Pokémon character names are trademarks of Nintendo.
