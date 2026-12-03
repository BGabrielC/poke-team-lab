"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonIndexEntry } from "@/lib/pokeapi";
import {
  formatDexNumber,
  formatPokemonName,
  spritePixelUrl,
} from "@/lib/pokemon";

interface PokemonPickerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  index: PokemonIndexEntry[];
  selectedIds: number[];
  onSelect: (id: number) => void;
}

const MAX_RESULTS = 60;

export function PokemonPicker({
  open,
  onOpenChange,
  index,
  selectedIds,
  onSelect,
}: PokemonPickerProps) {
  const { dict } = useLocale();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? index.filter(
          (entry) =>
            entry.name.includes(normalized) || String(entry.id) === normalized,
        )
      : index;

    return filtered.slice(0, MAX_RESULTS);
  }, [index, query]);

  const handleSelect = (id: number) => {
    onSelect(id);
    onOpenChange(false);
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="overflow-hidden p-0 sm:max-w-lg"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">{dict.team.pickerTitle}</DialogTitle>
        <DialogDescription className="sr-only">
          {dict.team.pickerDescription}
        </DialogDescription>
        <Command shouldFilter={false}>
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder={dict.team.searchPlaceholder}
          />
          <CommandList>
            <CommandEmpty>{dict.team.searchEmpty}</CommandEmpty>
            {results.map((entry) => {
              const disabled = selectedIds.includes(entry.id);

              return (
                <CommandItem
                  key={entry.id}
                  value={String(entry.id)}
                  disabled={disabled}
                  onSelect={() => {
                    if (!disabled) {
                      handleSelect(entry.id);
                    }
                  }}
                >
                  <Image
                    src={spritePixelUrl(entry.id)}
                    alt=""
                    width={32}
                    height={32}
                    unoptimized
                    className="size-8 [image-rendering:pixelated]"
                  />
                  <span className="font-mono text-xs text-muted-foreground">
                    {formatDexNumber(entry.id)}
                  </span>
                  <span className="font-medium">
                    {formatPokemonName(entry.name)}
                  </span>
                </CommandItem>
              );
            })}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
