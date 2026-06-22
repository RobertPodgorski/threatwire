"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

interface CopySummaryButtonProps {
  title: string;
  summary: string;
  link: string;
}

export function CopySummaryButton({ title, summary, link }: CopySummaryButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${title}\n\n${summary}\n\n${link}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      prompt("Copy this:", text);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="text-[#B8A16B] hover:text-[#d4c4a3] p-0.5"
      title="Copy"
    >
      {copied ? "✓" : <Copy className="size-2" />}
    </button>
  );
}
