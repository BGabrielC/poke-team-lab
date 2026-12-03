"use client";

import { Share2Icon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/LocaleProvider";

interface ShareTeamProps {
  disabled?: boolean;
}

export function ShareTeam({ disabled }: ShareTeamProps) {
  const { dict } = useLocale();

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(dict.share.copied);
    } catch {
      toast.error(dict.share.error);
    }
  };

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={handleShare}
      disabled={disabled}
    >
      <Share2Icon />
      {dict.share.button}
    </Button>
  );
}
