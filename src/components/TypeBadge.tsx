"use client";

import type { CSSProperties } from "react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import type { PokemonType } from "@/lib/typeChart";
import { typeColor, typeTextColor } from "@/lib/typeColors";
import { cn } from "@/lib/utils";

interface TypeBadgeProps {
  type: PokemonType;
  className?: string;
  style?: CSSProperties;
}

export function TypeBadge({ type, className, style }: TypeBadgeProps) {
  const { dict } = useLocale();

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase shadow-sm",
        className,
      )}
      style={{
        backgroundColor: typeColor(type),
        color: typeTextColor(type),
        ...style,
      }}
    >
      {dict.types[type]}
    </span>
  );
}
