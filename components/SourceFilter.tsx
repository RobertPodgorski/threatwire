"use client";

import { sources } from "@/lib/sources";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SourceFilterProps {
  activeSources: string[];
  onToggle: (sourceId: string) => void;
  onClear: () => void;
  className?: string;
}

export function SourceFilter({
  activeSources,
  onToggle,
  onClear,
  className,
}: SourceFilterProps) {
  const allActive = activeSources.length === 0;

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <span className="mr-2 text-[10px] font-medium uppercase tracking-[2px] text-muted-foreground font-mono shrink-0">
        FILTER
      </span>

      {/* All */}
      <Button
        variant="outline"
        size="sm"
        onClick={onClear}
        className={cn(
          "h-8 rounded-2xl px-4 text-[12px] font-medium tracking-tight border-border transition-all duration-200",
          allActive 
            ? "bg-[#166534] dark:bg-[#4ade80] text-white dark:text-[#08090c] border-[#166534] dark:border-[#4ade80] hover:bg-[#14532d] dark:hover:bg-[#86efac]" 
            : "text-muted-foreground hover:text-foreground hover:border-[#2a303a]"
        )}
      >
        ALL
      </Button>

      {sources.map((source) => {
        const isActive = allActive || activeSources.includes(source.id);
        return (
          <Button
            key={source.id}
            variant="outline"
            size="sm"
            onClick={() => onToggle(source.id)}
            className={cn(
              "h-8 rounded-2xl border-border px-3.5 text-[12px] font-medium tracking-tight transition-all duration-200",
              isActive
                ? "bg-muted text-foreground border-[#2a303a] shadow-inner"
                : "text-muted-foreground opacity-80 hover:opacity-100 hover:text-foreground hover:border-[#2a303a]"
            )}
          >
            {source.name}
          </Button>
        );
      })}

      {!allActive && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          className="h-8 px-3 text-[11px] text-[#5f6674] hover:text-[#f4f5f7] transition-colors"
        >
          Clear
        </Button>
      )}
    </div>
  );
}
