export function formatMultiplier(multiplier: number): string {
  if (multiplier === 0) {
    return "0";
  }
  if (multiplier === 0.25) {
    return "¼";
  }
  if (multiplier === 0.5) {
    return "½";
  }
  return `${multiplier}×`;
}

export function formatStat(value: number): string {
  return String(Math.round(value));
}

export function formatDecimal(value: number, fractionDigits = 1): string {
  return value.toFixed(fractionDigits);
}
