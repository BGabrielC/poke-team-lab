"use client";

import { EraserIcon, PlusIcon } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonIndexEntry } from "@/lib/pokeapi";
import {
  type PokemonStats,
  type PokemonSummary,
  STAT_KEYS,
} from "@/lib/pokemon";
import {
  addToTeam,
  isTeamFull,
  MAX_TEAM_SIZE,
  removeFromTeam,
  serializeTeamParam,
} from "@/lib/team";
import {
  analyzeTeamDefense,
  analyzeTeamOffense,
  type TypeChart,
} from "@/lib/typeChart";
import { DefenseHeatmap } from "./DefenseHeatmap";
import { OffenseStrip } from "./OffenseStrip";
import { PokemonPicker } from "./PokemonPicker";
import { ShareTeam } from "./ShareTeam";
import { SiteHeader } from "./SiteHeader";
import { StatsRadar } from "./StatsRadar";
import { TeamSlot } from "./TeamSlot";
import { ThreatSummary } from "./ThreatSummary";

interface LabProps {
  chart: TypeChart;
  index: PokemonIndexEntry[];
  initialPokemon: PokemonSummary[];
}

export function Lab({ chart, index, initialPokemon }: LabProps) {
  const { dict } = useLocale();
  const [pokemons, setPokemons] = useState<Record<number, PokemonSummary>>(() =>
    Object.fromEntries(initialPokemon.map((entry) => [entry.id, entry])),
  );
  const [teamIds, setTeamIds] = useState<number[]>(() =>
    initialPokemon.map((entry) => entry.id),
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const members = useMemo(
    () =>
      teamIds
        .map((id) => pokemons[id])
        .filter((entry): entry is PokemonSummary => entry !== undefined),
    [teamIds, pokemons],
  );

  const memberTypes = useMemo(
    () => members.map((member) => ({ id: member.id, types: member.types })),
    [members],
  );

  const defense = useMemo(
    () => analyzeTeamDefense(chart, memberTypes),
    [chart, memberTypes],
  );
  const offense = useMemo(
    () => analyzeTeamOffense(chart, memberTypes),
    [chart, memberTypes],
  );

  const statsSummary = useMemo(() => {
    if (members.length === 0) {
      return null;
    }

    const averages: PokemonStats = {
      hp: 0,
      attack: 0,
      defense: 0,
      specialAttack: 0,
      specialDefense: 0,
      speed: 0,
    };

    for (const member of members) {
      for (const key of STAT_KEYS) {
        averages[key] += member.stats[key];
      }
    }

    for (const key of STAT_KEYS) {
      averages[key] /= members.length;
    }

    const bstAverage =
      members.reduce((total, member) => total + member.bst, 0) / members.length;

    return { averages, bstAverage };
  }, [members]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (teamIds.length > 0) {
      params.set("team", serializeTeamParam(teamIds));
    } else {
      params.delete("team");
    }

    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", url);
  }, [teamIds]);

  const playCry = useCallback((pokemon: PokemonSummary) => {
    if (!pokemon.cry) {
      return;
    }

    audioRef.current?.pause();
    const audio = new Audio(pokemon.cry);
    audio.volume = 0.35;
    audioRef.current = audio;
    void audio.play().catch(() => undefined);
  }, []);

  const addPokemon = useCallback(
    async (id: number) => {
      if (teamIds.includes(id) || isTeamFull(teamIds)) {
        return;
      }

      try {
        const existing = pokemons[id];

        if (existing) {
          setTeamIds((prev) => addToTeam(prev, id));
          return;
        }

        const response = await fetch(`/api/pokemon/${id}`);

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = (await response.json()) as PokemonSummary;
        setPokemons((prev) => ({ ...prev, [data.id]: data }));
        setTeamIds((prev) => addToTeam(prev, id));
      } catch {
        toast.error(dict.team.loadError);
      }
    },
    [dict.team.loadError, pokemons, teamIds],
  );

  const removePokemon = useCallback((id: number) => {
    setTeamIds((prev) => removeFromTeam(prev, id));
  }, []);

  const slots = Array.from(
    { length: MAX_TEAM_SIZE },
    (_, index) => members[index] ?? null,
  );
  const full = isTeamFull(teamIds);

  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
        <section className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {dict.app.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {dict.team.description}
          </p>
        </section>

        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle>{dict.team.title}</CardTitle>
                <CardDescription>
                  <span className="tabular-nums">
                    {teamIds.length}
                    {" / "}
                    {MAX_TEAM_SIZE}
                  </span>{" "}
                  · {dict.team.counter}
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => setPickerOpen(true)}
                  disabled={full}
                >
                  <PlusIcon />
                  {full ? dict.team.full : dict.team.add}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setTeamIds([])}
                  disabled={teamIds.length === 0}
                >
                  <EraserIcon />
                  {dict.team.clear}
                </Button>
                <ShareTeam disabled={teamIds.length === 0} />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <AnimatePresence initial={false}>
                {slots.map((member, index) => (
                  <TeamSlot
                    key={member ? `pokemon-${member.id}` : `empty-${index}`}
                    pokemon={member}
                    onAdd={() => setPickerOpen(true)}
                    onRemove={() => {
                      if (member) {
                        removePokemon(member.id);
                      }
                    }}
                    onPlayCry={playCry}
                  />
                ))}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>

        {members.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
              <p className="font-medium">{dict.empty.title}</p>
              <p className="max-w-md text-sm text-muted-foreground">
                {dict.empty.description}
              </p>
              <Button
                className="mt-2"
                size="sm"
                onClick={() => setPickerOpen(true)}
              >
                <PlusIcon />
                {dict.team.add}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <DefenseHeatmap pokemon={members} defense={defense} />
            <div className="grid gap-6 lg:grid-cols-2">
              <ThreatSummary
                sharedWeaknesses={defense.sharedWeaknesses}
                unanswered={defense.unanswered}
              />
              <OffenseStrip offense={offense} />
            </div>
            {statsSummary ? (
              <StatsRadar
                averages={statsSummary.averages}
                bstAverage={statsSummary.bstAverage}
                count={members.length}
              />
            ) : null}
          </>
        )}

        <footer className="flex flex-col gap-1 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          <p>{dict.app.footer}</p>
          <p>{dict.app.sourceNotice}</p>
        </footer>
      </main>

      <PokemonPicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        index={index}
        selectedIds={teamIds}
        onSelect={(id) => {
          void addPokemon(id);
        }}
      />
    </div>
  );
}
