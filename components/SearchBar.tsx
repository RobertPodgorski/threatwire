"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SearchBar({ value, onChange, className }: SearchBarProps) {
  return (
    <div className={cn("relative w-full max-w-md group", className)}>
      <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-[#4ade80]" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search headlines, sources, or keywords…"
        className="h-11 w-full rounded-2xl border-border bg-card pl-11 pr-10 text-[14px] placeholder:text-muted-foreground focus:border-[#2a303a] focus-visible:ring-1 focus-visible:ring-[#4ade80]/40"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#5f6674] hover:bg-[#1a1f28] hover:text-[#f4f5f7] transition-colors"
          aria-label="Clear search"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
}
