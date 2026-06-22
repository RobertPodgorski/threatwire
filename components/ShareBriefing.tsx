"use client";

import { useState } from "react";
import { Link as LinkIcon, ExternalLink } from "lucide-react";

export function ShareBriefing() {
  const [copied, setCopied] = useState(false);
  const siteUrl = typeof window !== "undefined" ? window.location.origin : "https://threatwire.example";
  const shareText = "ThreatWire: Curated cybersecurity intelligence. No noise. Just signal.";
  const shareUrl = siteUrl;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // fallback
      prompt("Copy this link:", shareUrl);
    }
  };

  return (
    <div className="border border-[#2a2a2a] bg-[#111] p-6 rounded-lg">
      <div className="text-sm font-semibold tracking-tight text-[#B8A16B] mb-3">Share this briefing</div>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm px-4 py-1.5 border border-[#2a2a2a] hover:border-[#B8A16B] rounded transition-colors"
        >
          <ExternalLink className="size-4" /> X
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm px-4 py-1.5 border border-[#2a2a2a] hover:border-[#B8A16B] rounded transition-colors"
        >
          <ExternalLink className="size-4" /> LinkedIn
        </a>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 text-sm px-4 py-1.5 border border-[#2a2a2a] hover:border-[#B8A16B] rounded transition-colors"
        >
          <LinkIcon className="size-4" /> {copied ? "Copied!" : "Copy link"}
        </button>
      </div>
      <p className="text-[11px] text-[#6b6b6b] mt-2">Spread the signal. High-signal cyber intel for your network.</p>
    </div>
  );
}
