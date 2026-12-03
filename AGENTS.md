# AGENTS.md

Guía para agentes de IA que trabajen en este repositorio.

## Descripción

Herramienta bilingüe (EN/ES) para construir un equipo de seis Pokémon y analizar su **cobertura de tipos** y **stats**. Construida con:

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui (Base UI)
- Recharts + Motion
- Biome para formato y lint, Vitest para tests

No usa base de datos ni API keys. Se despliega en Vercel.

## Comandos

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción
- `npm run start` — servidor de producción
- `npm run typecheck` — comprobación de tipos (`tsc --noEmit`)
- `npm run lint` — Biome check
- `npm run format` — Biome format (write)
- `npm test` — tests (Vitest)
- `npm run test:watch` — tests en modo watch

## Arquitectura

- `src/app` — rutas (App Router).
  - `page.tsx` — server component: carga la tabla de tipos y el índice de Pokémon, restaura el equipo desde `?team=` y renderiza `Lab`.
  - `api/pokemon/[id]/route.ts` — proxy cacheado de un Pokémon (tipos, stats, sprites, cry).
  - `api/og/route.tsx` — genera la imagen Open Graph del equipo con `next/og`.
  - `layout.tsx` — metadatos, fuentes (Geist), `ThemeProvider` y `LocaleProvider`.
- `src/components` — componentes de UI.
  - `Lab.tsx` mantiene el estado; `TeamSlot`, `PokemonPicker`, `DefenseHeatmap`, `ThreatSummary`, `OffenseStrip`, `StatsRadar` y `ShareTeam` son los bloques funcionales.
  - `ui/` — componentes shadcn/ui (no editar salvo necesidad; hay overrides de lint en `biome.json`).
- `src/lib` — utilidades.
  - `pokeapi.ts` (fetchers de servidor), `typeChart.ts` (matemática de efectividad de tipos), `team.ts` (encode/decode de la URL), `pokemon.ts`, `typeColors.ts`, `format.ts`, `utils.ts`.
  - `i18n/` — diccionarios EN/ES (`content.ts`), tipos (`types.ts`) y `LocaleProvider`.

## i18n

- Bilingüe EN/ES con contexto propio (`LocaleProvider` + `useLocale()`), persistido en `localStorage` como `data-locale`. Idioma por defecto: inglés (`DEFAULT_LOCALE` en `src/lib/i18n/types.ts`).
- Todo cambio de texto debe hacerse en el diccionario `content.ts` (EN y ES) manteniendo paridad de claves.
- Los textos de UI viven en `content.ts`; los tipos del diccionario en `types.ts`.

## Tema

- Tema oscuro por defecto (`defaultTheme="dark"` en `ThemeProvider`), con opción claro/sistema mediante `next-themes` (`attribute="class"`).
- Estilos globales y tokens en `src/app/globals.css`.

## Datos y caché

- Datos desde [PokéAPI](https://pokeapi.co) (sin API key). Los emparejamientos de tipos se derivan de los endpoints `/type` y se cachean 24h; los sprites se sirven desde el repositorio de sprites de PokeAPI (GIFs animados, sprites pixel y artwork oficial).
- Los fetchers de servidor usan la Data Cache de Next (`fetch(..., { next: { revalidate } })`).

## Convenciones

Reglas generales (comentarios, idioma, verificación y Git): ver `~/.config/opencode/AGENTS.md`.

## Despliegue

- En Vercel, definir `NEXT_PUBLIC_SITE_URL` con la URL de producción para que resuelvan las imágenes Open Graph.

## Git

- Repositorio: `https://github.com/BGabrielC/poke-team-lab` (ramas `main` y `dev`).
- `gh` está configurado como credential helper para los push.
