import { describe, expect, it } from "vitest";
import {
  addToTeam,
  isTeamFull,
  MAX_TEAM_SIZE,
  parseTeamParam,
  removeFromTeam,
  serializeTeamParam,
  toggleInTeam,
} from "./team";

describe("parseTeamParam", () => {
  it("parses a comma separated list", () => {
    expect(parseTeamParam("25,6,9")).toEqual([25, 6, 9]);
  });

  it("ignores invalid values and duplicates", () => {
    expect(parseTeamParam("25,foo,-1,0,25,9")).toEqual([25, 9]);
  });

  it("returns an empty array for empty input", () => {
    expect(parseTeamParam(null)).toEqual([]);
    expect(parseTeamParam("")).toEqual([]);
  });

  it(`caps the team at ${MAX_TEAM_SIZE}`, () => {
    expect(parseTeamParam("1,2,3,4,5,6,7,8")).toHaveLength(MAX_TEAM_SIZE);
  });
});

describe("serializeTeamParam", () => {
  it("joins ids and caps the size", () => {
    expect(serializeTeamParam([25, 6, 9])).toBe("25,6,9");
    expect(serializeTeamParam([1, 2, 3, 4, 5, 6, 7])).toBe("1,2,3,4,5,6");
  });
});

describe("team mutations", () => {
  it("adds a new id", () => {
    expect(addToTeam([1, 2], 3)).toEqual([1, 2, 3]);
  });

  it("does not add duplicates", () => {
    expect(addToTeam([1, 2], 2)).toEqual([1, 2]);
  });

  it("does not exceed the maximum size", () => {
    const full = [1, 2, 3, 4, 5, 6];
    expect(isTeamFull(full)).toBe(true);
    expect(addToTeam(full, 7)).toEqual(full);
  });

  it("removes an id", () => {
    expect(removeFromTeam([1, 2, 3], 2)).toEqual([1, 3]);
  });

  it("toggles an id", () => {
    expect(toggleInTeam([1, 2], 3)).toEqual([1, 2, 3]);
    expect(toggleInTeam([1, 2, 3], 3)).toEqual([1, 2]);
  });
});
