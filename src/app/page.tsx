import type { Metadata } from "next";
import { Lab } from "@/components/Lab";
import { getPokemon, getPokemonIndex, getTypeChart } from "@/lib/pokeapi";
import type { PokemonSummary } from "@/lib/pokemon";
import { parseTeamParam, serializeTeamParam } from "@/lib/team";

export const revalidate = 3600;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pokelab.gabrielcutas.com";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ team?: string }>;
}): Promise<Metadata> {
  const { team } = await searchParams;
  const ids = parseTeamParam(team);
  const image =
    ids.length > 0 ? `/api/og?team=${serializeTeamParam(ids)}` : "/api/og";

  return {
    metadataBase: new URL(SITE_URL),
    openGraph: {
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [image],
    },
  };
}

async function loadPokemon(ids: number[]): Promise<PokemonSummary[]> {
  const results = await Promise.all(
    ids.map(async (id) => {
      try {
        return await getPokemon(id);
      } catch {
        return null;
      }
    }),
  );

  return results.filter((entry): entry is PokemonSummary => entry !== null);
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ team?: string }>;
}) {
  const { team } = await searchParams;
  const ids = parseTeamParam(team);

  const [chart, index, initialPokemon] = await Promise.all([
    getTypeChart(),
    getPokemonIndex(),
    loadPokemon(ids),
  ]);

  return <Lab chart={chart} index={index} initialPokemon={initialPokemon} />;
}
