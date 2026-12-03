export const MAX_TEAM_SIZE = 6;

export function parseTeamParam(value: string | null | undefined): number[] {
  if (!value) {
    return [];
  }

  const ids: number[] = [];

  for (const chunk of value.split(",")) {
    const id = Number.parseInt(chunk.trim(), 10);

    if (!Number.isInteger(id) || id <= 0 || ids.includes(id)) {
      continue;
    }

    ids.push(id);

    if (ids.length === MAX_TEAM_SIZE) {
      break;
    }
  }

  return ids;
}

export function serializeTeamParam(ids: number[]): string {
  return ids.slice(0, MAX_TEAM_SIZE).join(",");
}

export function isTeamFull(ids: number[]): boolean {
  return ids.length >= MAX_TEAM_SIZE;
}

export function addToTeam(ids: number[], id: number): number[] {
  if (ids.includes(id) || isTeamFull(ids)) {
    return ids;
  }

  return [...ids, id];
}

export function removeFromTeam(ids: number[], id: number): number[] {
  return ids.filter((current) => current !== id);
}

export function toggleInTeam(ids: number[], id: number): number[] {
  return ids.includes(id) ? removeFromTeam(ids, id) : addToTeam(ids, id);
}
