"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RefreshCw } from "lucide-react";

interface RefreshButtonProps {
  onRefresh: () => void;
  isLoading: boolean;
  lastUpdated?: string;
  className?: string;
}

export function RefreshButton({
  onRefresh,
  isLoading,
  lastUpdated,
  className,
}: RefreshButtonProps) {
  const timeLabel = lastUpdated
    ? new Date(lastUpdated).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Button
        onClick={onRefresh}
        disabled={isLoading}
        variant="outline"
        size="sm"
        className="h-9 gap-2 rounded-2xl border-border bg-card px-4 font-mono text-[11px] tracking-[1.5px] text-foreground hover:bg-muted hover:border-[#2a303a] active:bg-muted/80 transition-all"
      >
        <RefreshCw className={cn("size-3.5", isLoading && "animate-spin")} />
        {isLoading ? "REFRESHING…" : "REFRESH"}
      </Button>
      {timeLabel && (
        <span className="hidden text-[10.5px] font-medium tabular-nums text-muted-foreground sm:inline">
          Last updated {timeLabel}
        </span>
      )}
    </div>
  );
}
