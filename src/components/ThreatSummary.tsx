"use client";

import { ShieldAlertIcon, ShieldCheckIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonType } from "@/lib/typeChart";
import { TypeBadge } from "./TypeBadge";

interface ThreatSummaryProps {
  sharedWeaknesses: PokemonType[];
  unanswered: PokemonType[];
}

export function ThreatSummary({
  sharedWeaknesses,
  unanswered,
}: ThreatSummaryProps) {
  const { dict } = useLocale();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{dict.defense.title}</CardTitle>
        <CardDescription>{dict.defense.description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5 sm:grid-cols-2">
        <section className="flex flex-col gap-2">
          <h3 className="flex items-center gap-1.5 text-sm font-medium">
            <ShieldAlertIcon className="size-4 text-red-500" />
            {dict.defense.sharedWeaknesses}
          </h3>
          {sharedWeaknesses.length === 0 ? (
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <ShieldCheckIcon className="size-4 text-emerald-500" />
              {dict.defense.noSharedWeaknesses}
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {sharedWeaknesses.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>
          )}
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="flex items-center gap-1.5 text-sm font-medium">
            <ShieldAlertIcon className="size-4 text-amber-500" />
            {dict.defense.unanswered}
          </h3>
          {unanswered.length === 0 ? (
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <ShieldCheckIcon className="size-4 text-emerald-500" />
              {dict.defense.noUnanswered}
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {unanswered.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>
          )}
        </section>
      </CardContent>
    </Card>
  );
}
