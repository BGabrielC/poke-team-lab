"use client";

import { motion } from "motion/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatMultiplier } from "@/lib/format";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import {
  capitalize,
  formatDexNumber,
  type PokemonSummary,
} from "@/lib/pokemon";
import type { DefenseCategory, TeamDefense } from "@/lib/typeChart";
import { typeColor, typeTextColor } from "@/lib/typeColors";
import { cn } from "@/lib/utils";

interface DefenseHeatmapProps {
  pokemon: PokemonSummary[];
  defense: TeamDefense;
}

function cellBackground(category: DefenseCategory, multiplier: number): string {
  switch (category) {
    case "weak":
      return multiplier >= 4 ? "rgba(239,68,68,0.9)" : "rgba(239,68,68,0.5)";
    case "resist":
      return multiplier <= 0.25
        ? "rgba(16,185,129,0.7)"
        : "rgba(16,185,129,0.35)";
    case "immune":
      return "rgba(59,130,246,0.9)";
    default:
      return "transparent";
  }
}

function cellTextClass(category: DefenseCategory): string {
  if (category === "neutral") {
    return "text-muted-foreground/50";
  }
  return "text-white";
}

export function DefenseHeatmap({ pokemon, defense }: DefenseHeatmapProps) {
  const { dict } = useLocale();
  const byId = new Map(pokemon.map((entry) => [entry.id, entry]));

  const legend: Array<{ label: string; className: string }> = [
    { label: dict.defense.legendWeak, className: "bg-red-500/70" },
    { label: dict.defense.legendResist, className: "bg-emerald-500/60" },
    { label: dict.defense.legendImmune, className: "bg-blue-500/80" },
    { label: dict.defense.legendNeutral, className: "bg-muted-foreground/20" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{dict.defense.title}</CardTitle>
        <CardDescription>{dict.defense.description}</CardDescription>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {legend.map((item) => (
            <span key={item.label} className="flex items-center gap-1.5">
              <span className={cn("size-2.5 rounded-sm", item.className)} />
              {item.label}
            </span>
          ))}
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto px-0">
        <table className="min-w-max border-separate border-spacing-px px-4">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-card pr-2 text-left" />
              {defense.summary.map((entry) => (
                <th key={entry.attack} className="p-0">
                  <span
                    className="flex h-7 w-9 items-center justify-center rounded-t text-[10px] font-bold uppercase"
                    style={{
                      backgroundColor: typeColor(entry.attack),
                      color: typeTextColor(entry.attack),
                    }}
                    title={dict.types[entry.attack]}
                  >
                    {dict.types[entry.attack].slice(0, 3)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {defense.rows.map((row, rowIndex) => {
              const member = byId.get(row.id);
              const primary = member ? typeColor(member.types[0]) : "#888";

              return (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: rowIndex * 0.05, duration: 0.25 }}
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 max-w-36 bg-card pr-2 text-left font-normal"
                  >
                    <span className="flex items-center gap-1.5">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: primary }}
                      />
                      <span className="truncate text-xs font-medium">
                        {member
                          ? capitalize(member.name)
                          : formatDexNumber(row.id)}
                      </span>
                    </span>
                  </th>
                  {row.cells.map((cell) => (
                    <td key={cell.attack} className="p-0">
                      <span
                        className={cn(
                          "flex h-7 w-9 items-center justify-center rounded text-[11px] font-semibold tabular-nums",
                          cellTextClass(cell.category),
                        )}
                        style={{
                          backgroundColor: cellBackground(
                            cell.category,
                            cell.multiplier,
                          ),
                        }}
                      >
                        {cell.category === "neutral"
                          ? ""
                          : formatMultiplier(cell.multiplier)}
                      </span>
                    </td>
                  ))}
                </motion.tr>
              );
            })}
            <tr>
              <th
                scope="row"
                className="sticky left-0 z-10 bg-card pt-2 pr-2 text-left text-[10px] font-semibold tracking-wide text-muted-foreground uppercase"
              >
                {dict.defense.legendWeak}
              </th>
              {defense.summary.map((entry) => (
                <td key={entry.attack} className="pt-2 text-center">
                  <span
                    className={cn(
                      "inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold tabular-nums",
                      entry.weak >= 2
                        ? "bg-red-500/80 text-white"
                        : entry.weak === 1
                          ? "bg-muted text-foreground"
                          : "text-muted-foreground/40",
                    )}
                  >
                    {entry.weak}
                  </span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
