"use client";

import { Presentation } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface GenerateStrategyDeckButtonProps {
  loading: boolean;
  onClick: () => void;
  className?: string;
}

export function GenerateStrategyDeckButton({
  loading,
  onClick,
  className,
}: GenerateStrategyDeckButtonProps) {
  return (
    <Button
      className={cn("rounded-sm bg-[#17324d] hover:bg-[#244a69]", className)}
      disabled={loading}
      onClick={onClick}
    >
      <Presentation className="mr-2 h-4 w-4" />
      {loading ? "Generating Deck…" : "Generate Strategy Deck"}
    </Button>
  );
}
