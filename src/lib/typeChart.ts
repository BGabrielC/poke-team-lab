export const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
] as const;

export type PokemonType = (typeof POKEMON_TYPES)[number];

export type TypeChart = Record<PokemonType, Record<PokemonType, number>>;

export interface TypeRelation {
  name: PokemonType;
  doubleDamageTo: PokemonType[];
  halfDamageTo: PokemonType[];
  noDamageTo: PokemonType[];
}

export function isPokemonType(value: string): value is PokemonType {
  return (POKEMON_TYPES as readonly string[]).includes(value);
}

export function buildTypeChart(relations: TypeRelation[]): TypeChart {
  const chart = {} as TypeChart;

  for (const attacker of POKEMON_TYPES) {
    const row = {} as Record<PokemonType, number>;
    for (const defender of POKEMON_TYPES) {
      row[defender] = 1;
    }
    chart[attacker] = row;
  }

  for (const relation of relations) {
    for (const defender of relation.doubleDamageTo) {
      chart[relation.name][defender] = 2;
    }
    for (const defender of relation.halfDamageTo) {
      chart[relation.name][defender] = 0.5;
    }
    for (const defender of relation.noDamageTo) {
      chart[relation.name][defender] = 0;
    }
  }

  return chart;
}

export function attackMultiplier(
  chart: TypeChart,
  attacker: PokemonType,
  defenderTypes: PokemonType[],
): number {
  let multiplier = 1;

  for (const defender of defenderTypes) {
    multiplier *= chart[attacker][defender];
  }

  return multiplier;
}

export type DefenseCategory = "immune" | "resist" | "neutral" | "weak";

export function categorizeDefense(multiplier: number): DefenseCategory {
  if (multiplier === 0) {
    return "immune";
  }
  if (multiplier < 1) {
    return "resist";
  }
  if (multiplier > 1) {
    return "weak";
  }
  return "neutral";
}

export interface TeamMemberTypes {
  id: number;
  types: PokemonType[];
}

export interface DefenseCell {
  attack: PokemonType;
  multiplier: number;
  category: DefenseCategory;
}

export interface DefenseRow {
  id: number;
  types: PokemonType[];
  cells: DefenseCell[];
}

export interface DefenseSummaryEntry {
  attack: PokemonType;
  weak: number;
  resist: number;
  immune: number;
  neutral: number;
}

export interface TeamDefense {
  rows: DefenseRow[];
  summary: DefenseSummaryEntry[];
  sharedWeaknesses: PokemonType[];
  unanswered: PokemonType[];
}

export function analyzeTeamDefense(
  chart: TypeChart,
  team: TeamMemberTypes[],
): TeamDefense {
  const rows: DefenseRow[] = team.map((member) => ({
    id: member.id,
    types: member.types,
    cells: POKEMON_TYPES.map((attack) => {
      const multiplier = attackMultiplier(chart, attack, member.types);
      return { attack, multiplier, category: categorizeDefense(multiplier) };
    }),
  }));

  const summary: DefenseSummaryEntry[] = POKEMON_TYPES.map((attack) => {
    const entry: DefenseSummaryEntry = {
      attack,
      weak: 0,
      resist: 0,
      immune: 0,
      neutral: 0,
    };

    for (const member of team) {
      const category = categorizeDefense(
        attackMultiplier(chart, attack, member.types),
      );
      entry[category] += 1;
    }

    return entry;
  });

  const sharedWeaknesses = summary
    .filter((entry) => entry.weak >= 2)
    .map((entry) => entry.attack);
  const unanswered = summary
    .filter((entry) => entry.resist === 0 && entry.immune === 0)
    .map((entry) => entry.attack);

  return { rows, summary, sharedWeaknesses, unanswered };
}

export type OffenseCategory = "covered" | "neutral" | "resisted" | "none";

export interface OffenseEntry {
  defender: PokemonType;
  multiplier: number;
  category: OffenseCategory;
}

export interface TeamOffense {
  entries: OffenseEntry[];
  covered: PokemonType[];
  neutral: PokemonType[];
  resisted: PokemonType[];
  none: PokemonType[];
}

export function analyzeTeamOffense(
  chart: TypeChart,
  team: TeamMemberTypes[],
): TeamOffense {
  const entries: OffenseEntry[] = POKEMON_TYPES.map((defender) => {
    let best: number | null = null;

    for (const member of team) {
      for (const attacker of member.types) {
        const value = chart[attacker][defender];
        best = best === null ? value : Math.max(best, value);
      }
    }

    const multiplier = best ?? 0;
    const category: OffenseCategory =
      best === null || multiplier === 0
        ? "none"
        : multiplier >= 2
          ? "covered"
          : multiplier < 1
            ? "resisted"
            : "neutral";

    return { defender, multiplier, category };
  });

  return {
    entries,
    covered: entries
      .filter((entry) => entry.category === "covered")
      .map((entry) => entry.defender),
    neutral: entries
      .filter((entry) => entry.category === "neutral")
      .map((entry) => entry.defender),
    resisted: entries
      .filter((entry) => entry.category === "resisted")
      .map((entry) => entry.defender),
    none: entries
      .filter((entry) => entry.category === "none")
      .map((entry) => entry.defender),
  };
}
