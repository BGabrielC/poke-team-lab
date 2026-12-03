import type { PokemonType } from "./typeChart";

export const STAT_KEYS = [
  "hp",
  "attack",
  "defense",
  "specialAttack",
  "specialDefense",
  "speed",
] as const;

export type StatKey = (typeof STAT_KEYS)[number];

export type PokemonStats = Record<StatKey, number>;

export interface PokemonSummary {
  id: number;
  name: string;
  types: PokemonType[];
  stats: PokemonStats;
  bst: number;
  sprite: string | null;
  artwork: string | null;
  cry: string | null;
}

export function baseStatTotal(stats: PokemonStats): number {
  return STAT_KEYS.reduce((total, key) => total + stats[key], 0);
}

export function officialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function spritePixelUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatPokemonName(name: string): string {
  return name
    .split("-")
    .map((part) => capitalize(part))
    .join(" ");
}

export function formatDexNumber(id: number): string {
  return `#${String(id).padStart(4, "0")}`;
}
