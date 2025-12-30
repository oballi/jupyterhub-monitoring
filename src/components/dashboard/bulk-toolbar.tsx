"use client";

import { Button } from "@/components/ui/button";
import { Square, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface BulkToolbarProps {
  selectedCount: number;
  onStopSelected: () => void;
  onClearSelection: () => void;
  isLoading?: boolean;
}

export function BulkToolbar({
  selectedCount,
  onStopSelected,
  onClearSelection,
  isLoading = false,
}: BulkToolbarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      className={cn(
        "animate-fade-in fixed bottom-6 left-1/2 -translate-x-1/2 z-50",
        "flex items-center gap-3 rounded-xl border border-border/50",
        "bg-card/95 px-4 py-3 shadow-2xl backdrop-blur-xl"
      )}
    >
      <span className="text-sm font-medium text-muted-foreground">
        <span className="text-primary font-bold">{selectedCount}</span> server
        {selectedCount > 1 ? "s" : ""} selected
      </span>

      <div className="h-4 w-px bg-border" />

      <Button
        variant="destructive"
        size="sm"
        onClick={onStopSelected}
        disabled={isLoading}
        className="gap-2"
      >
        <Square className="h-3.5 w-3.5" />
        Stop Selected
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={onClearSelection}
        className="h-8 w-8"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}

