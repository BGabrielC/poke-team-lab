"use client";

import { LanguagesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function LanguageToggle() {
  const { locale, toggleLocale, dict } = useLocale();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLocale}
      aria-label={`${dict.language.label}: ${locale === "en" ? "English" : "Español"}`}
    >
      <LanguagesIcon />
      {locale === "en" ? "ES" : "EN"}
    </Button>
  );
}
