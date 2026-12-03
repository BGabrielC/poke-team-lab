"use client";

import { PlusIcon, XIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { capitalize, type PokemonSummary } from "@/lib/pokemon";
import { typeColor } from "@/lib/typeColors";
import { TypeBadge } from "./TypeBadge";

interface TeamSlotProps {
  pokemon: PokemonSummary | null;
  onAdd: () => void;
  onRemove: () => void;
  onPlayCry: (pokemon: PokemonSummary) => void;
}

export function TeamSlot({
  pokemon,
  onAdd,
  onRemove,
  onPlayCry,
}: TeamSlotProps) {
  const { dict } = useLocale();

  if (!pokemon) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className="flex min-h-44 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border/70 bg-card/40 text-muted-foreground transition hover:border-primary/60 hover:text-foreground"
      >
        <PlusIcon className="size-5" />
        <span className="text-sm">{dict.team.add}</span>
      </button>
    );
  }

  const primary = typeColor(pokemon.types[0]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="relative flex min-h-44 flex-col items-center gap-2 overflow-hidden rounded-2xl p-3 ring-1 ring-foreground/10"
      style={{
        background: `linear-gradient(160deg, ${primary}33, transparent 70%)`,
      }}
    >
      <button
        type="button"
        onClick={onRemove}
        aria-label={`${dict.team.remove} ${capitalize(pokemon.name)}`}
        className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-background/70 text-muted-foreground transition hover:bg-destructive/15 hover:text-destructive"
      >
        <XIcon className="size-3.5" />
      </button>

      <button
        type="button"
        onClick={() => onPlayCry(pokemon)}
        aria-label={capitalize(pokemon.name)}
        className="mt-1 transition-transform hover:scale-110"
      >
        {pokemon.sprite ? (
          <Image
            src={pokemon.sprite}
            alt={pokemon.name}
            width={96}
            height={96}
            unoptimized
            className="h-24 w-24 drop-shadow-lg"
          />
        ) : null}
      </button>

      <p className="text-sm leading-none font-semibold">
        {capitalize(pokemon.name)}
      </p>

      <div className="flex flex-wrap justify-center gap-1">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>

      <p className="text-xs text-muted-foreground tabular-nums">
        BST {pokemon.bst}
      </p>
    </motion.div>
  );
}
