import type { PokemonType } from "../typeChart";

export type Locale = "en" | "es";

export const LOCALES: Locale[] = ["en", "es"];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "data-locale";

export const LOCALE_TAGS: Record<Locale, string> = {
  en: "en-US",
  es: "es-ES",
};

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  es: "Español",
};

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  app: {
    name: string;
    tagline: string;
    footer: string;
    sourceNotice: string;
  };
  team: {
    title: string;
    description: string;
    emptySlot: string;
    add: string;
    remove: string;
    clear: string;
    full: string;
    counter: string;
    searchPlaceholder: string;
    searchEmpty: string;
    pickerTitle: string;
    pickerDescription: string;
    loadError: string;
  };
  defense: {
    title: string;
    description: string;
    attackType: string;
    sharedWeaknesses: string;
    noSharedWeaknesses: string;
    unanswered: string;
    noUnanswered: string;
    legendWeak: string;
    legendResist: string;
    legendImmune: string;
    legendNeutral: string;
  };
  offense: {
    title: string;
    description: string;
    covered: string;
    neutral: string;
    resisted: string;
    none: string;
  };
  stats: {
    title: string;
    description: string;
    bst: string;
    average: string;
    hp: string;
    attack: string;
    defense: string;
    specialAttack: string;
    specialDefense: string;
    speed: string;
  };
  share: {
    button: string;
    copied: string;
    error: string;
  };
  empty: {
    title: string;
    description: string;
  };
  types: Record<PokemonType, string>;
  theme: {
    toggle: string;
    light: string;
    dark: string;
    system: string;
  };
  language: {
    label: string;
  };
}
