"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonType, TeamOffense } from "@/lib/typeChart";
import { TypeBadge } from "./TypeBadge";

interface OffenseStripProps {
  offense: TeamOffense;
}

const GROUPS = [
  { key: "covered", dot: "bg-emerald-500" },
  { key: "neutral", dot: "bg-muted-foreground/40" },
  { key: "resisted", dot: "bg-amber-500" },
  { key: "none", dot: "bg-red-500" },
] as const;

export function OffenseStrip({ offense }: OffenseStripProps) {
  const { dict } = useLocale();

  const groups: Array<{
    key: (typeof GROUPS)[number]["key"];
    dot: string;
    types: PokemonType[];
  }> = [
    { key: "covered", dot: GROUPS[0].dot, types: offense.covered },
    { key: "neutral", dot: GROUPS[1].dot, types: offense.neutral },
    { key: "resisted", dot: GROUPS[2].dot, types: offense.resisted },
    { key: "none", dot: GROUPS[3].dot, types: offense.none },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{dict.offense.title}</CardTitle>
        <CardDescription>{dict.offense.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {groups.map((group) => (
          <div key={group.key} className="flex flex-col gap-1.5">
            <span className="flex items-center gap-2 text-sm font-medium">
              <span className={`size-2.5 rounded-full ${group.dot}`} />
              {dict.offense[group.key]}
              <span className="text-xs text-muted-foreground tabular-nums">
                ({group.types.length})
              </span>
            </span>
            {group.types.length === 0 ? (
              <span className="text-xs text-muted-foreground">—</span>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {group.types.map((type) => (
                  <TypeBadge key={type} type={type} />
                ))}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
