import { describe, expect, it } from "vitest";
import {
  analyzeTeamDefense,
  analyzeTeamOffense,
  attackMultiplier,
  buildTypeChart,
  categorizeDefense,
  type TypeRelation,
} from "./typeChart";

const relations: TypeRelation[] = [
  {
    name: "fire",
    doubleDamageTo: ["grass", "ice"],
    halfDamageTo: ["water"],
    noDamageTo: [],
  },
  { name: "water", doubleDamageTo: ["fire"], halfDamageTo: [], noDamageTo: [] },
  {
    name: "grass",
    doubleDamageTo: ["water"],
    halfDamageTo: ["fire"],
    noDamageTo: [],
  },
  { name: "rock", doubleDamageTo: ["fire"], halfDamageTo: [], noDamageTo: [] },
  {
    name: "normal",
    doubleDamageTo: [],
    halfDamageTo: [],
    noDamageTo: ["ghost"],
  },
];

const chart = buildTypeChart(relations);

describe("buildTypeChart", () => {
  it("defaults every matchup to neutral", () => {
    expect(chart.fire.normal).toBe(1);
    expect(chart.dragon.fairy).toBe(1);
  });

  it("applies double, half and zero damage relations", () => {
    expect(chart.fire.grass).toBe(2);
    expect(chart.fire.water).toBe(0.5);
    expect(chart.normal.ghost).toBe(0);
  });
});

describe("attackMultiplier", () => {
  it("returns the single-type multiplier", () => {
    expect(attackMultiplier(chart, "fire", ["grass"])).toBe(2);
  });

  it("multiplies across dual types", () => {
    expect(attackMultiplier(chart, "fire", ["grass", "water"])).toBe(1);
    expect(attackMultiplier(chart, "fire", ["grass", "ice"])).toBe(4);
    expect(attackMultiplier(chart, "rock", ["fire", "grass"])).toBe(2);
  });
});

describe("categorizeDefense", () => {
  it("maps multipliers to categories", () => {
    expect(categorizeDefense(0)).toBe("immune");
    expect(categorizeDefense(0.25)).toBe("resist");
    expect(categorizeDefense(0.5)).toBe("resist");
    expect(categorizeDefense(1)).toBe("neutral");
    expect(categorizeDefense(2)).toBe("weak");
    expect(categorizeDefense(4)).toBe("weak");
  });
});

describe("analyzeTeamDefense", () => {
  const team = [
    { id: 1, types: ["fire"] as const },
    { id: 2, types: ["fire"] as const },
  ];

  it("detects shared weaknesses", () => {
    const result = analyzeTeamDefense(
      chart,
      team.map((m) => ({ id: m.id, types: [...m.types] })),
    );
    expect(result.sharedWeaknesses).toContain("water");
    expect(result.sharedWeaknesses).toContain("rock");
  });

  it("builds a cell per member and attack type", () => {
    const result = analyzeTeamDefense(chart, [{ id: 1, types: ["water"] }]);
    expect(result.rows).toHaveLength(1);
    expect(result.rows[0].cells).toHaveLength(18);
  });
});

describe("analyzeTeamOffense", () => {
  it("classifies coverage from the team's types", () => {
    const result = analyzeTeamOffense(chart, [{ id: 1, types: ["fire"] }]);
    expect(result.covered).toContain("grass");
    expect(result.resisted).toContain("water");
    expect(result.neutral).toContain("normal");
  });

  it("reports no coverage for an empty team", () => {
    const result = analyzeTeamOffense(chart, []);
    expect(result.none).toHaveLength(18);
    expect(result.covered).toHaveLength(0);
  });
});
