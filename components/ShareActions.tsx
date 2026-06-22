"use client";

import { useState } from "react";
import { Link as LinkIcon, Share2 } from "lucide-react";

interface ShareActionsProps {
  url: string;
  title: string;
}

export function ShareActions({ url, title }: ShareActionsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const handleWebShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: title,
          url,
        });
      } catch {
        // cancelled or error
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <>
      <a
        href={`https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="share-icon p-0.5"
        aria-label="Share on X"
        title="Share on X"
      >
        𝕏
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="share-icon p-0.5 text-[8px] font-bold text-[#B8A16B]"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
      >
        in
      </a>
      <button
        onClick={handleCopyLink}
        className="share-icon p-0.5"
        aria-label="Copy link"
        title="Copy link"
      >
        {copied ? "✓" : <LinkIcon className="size-2" />}
      </button>
      <button
        onClick={handleWebShare}
        className="share-icon p-0.5"
        aria-label="Share"
        title="Share"
      >
        <Share2 className="size-2" />
      </button>
    </>
  );
}
