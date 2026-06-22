"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { generateSummary, generateExploitSummary } from "@/lib/summarize";
import { cn } from "@/lib/utils";

interface GrokSummarizerProps {
  title: string;
  excerpt?: string;
  isExploit?: boolean;
  exploit?: any; // for Critical Exploits
  className?: string;
}

export function GrokSummarizer({
  title,
  excerpt = "",
  isExploit = false,
  exploit,
  className,
}: GrokSummarizerProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (summary) {
      // Allow re-summarize if wanted, or do nothing
      setSummary(null);
    }

    setIsLoading(true);

    // Small delay to feel like Grok is "thinking" — premium touch
    await new Promise((resolve) => setTimeout(resolve, 650));

    let generated = "";

    if (isExploit && exploit) {
      generated = generateExploitSummary(exploit);
    } else {
      generated = generateSummary(title, excerpt);
    }

    setSummary(generated);
    setIsLoading(false);
  };

  return (
    <div className={cn("mt-2", className)}>
      <button
        onClick={handleSummarize}
        disabled={isLoading}
        className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[1.5px] text-[#B8A16B] hover:text-[#d4c4a3] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Sparkles className="size-3.5" />
        {isLoading ? "Grok is thinking..." : summary ? "Re-summarize with Grok" : "Summarize with Grok"}
      </button>

      {isLoading && (
        <div className="mt-3 p-3 border border-[#2a2a2a] bg-[#0f0f0f] rounded text-[12px] text-[#B8A16B] animate-pulse">
          Generating a precise summary...
        </div>
      )}

      {summary && !isLoading && (
        <div className="mt-3 p-3 border border-[#2a2a2a] bg-[#111111] rounded">
          <div className="text-[10px] uppercase tracking-[2px] text-[#B8A16B] mb-1.5 flex items-center gap-1">
            <Sparkles className="size-3" /> Grok Summary
          </div>
          <p className="text-[13px] leading-[1.55] text-[#c8c8c8]">
            {summary}
          </p>
        </div>
      )}
    </div>
  );
}
