"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { type PokemonStats, STAT_KEYS } from "@/lib/pokemon";

interface StatsRadarProps {
  averages: PokemonStats;
  bstAverage: number;
  count: number;
}

const DOMAIN_MAX = 160;

export function StatsRadar({ averages, bstAverage, count }: StatsRadarProps) {
  const { dict } = useLocale();

  const data = STAT_KEYS.map((key) => ({
    stat: dict.stats[key],
    value: Math.round(averages[key]),
  }));

  const config = {
    value: { label: dict.stats.average, color: "var(--chart-1)" },
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>{dict.stats.title}</CardTitle>
            <CardDescription>{dict.stats.description}</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">{dict.stats.bst}</p>
            <p className="text-lg font-semibold tabular-nums">
              {Math.round(bstAverage)}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={config}
          className="mx-auto aspect-square max-h-72 w-full"
        >
          <RadarChart data={data} outerRadius="72%">
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarGrid />
            <PolarAngleAxis dataKey="stat" tick={{ fontSize: 11 }} />
            <PolarRadiusAxis
              domain={[0, DOMAIN_MAX]}
              tick={false}
              axisLine={false}
            />
            <Radar
              dataKey="value"
              stroke="var(--color-value)"
              fill="var(--color-value)"
              fillOpacity={0.45}
              strokeWidth={2}
            />
          </RadarChart>
        </ChartContainer>
        <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-3">
          {STAT_KEYS.map((key) => (
            <div key={key} className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">{dict.stats[key]}</span>
              <span className="font-medium tabular-nums">
                {Math.round(averages[key])}
              </span>
            </div>
          ))}
          <div className="col-span-full mt-1 text-xs text-muted-foreground">
            {dict.stats.average} · {count}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
