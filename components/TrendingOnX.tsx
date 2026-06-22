"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface XPost {
  id: string;
  author: string;
  handle: string;
  text: string;
  time: string;
  likes: number;
  url: string;
}

const mockPosts: XPost[] = [
  {
    id: "1",
    author: "The Hacker News",
    handle: "@TheHackersNews",
    text: "Critical zero-day in Ivanti Connect Secure VPN actively exploited. CISA urges immediate mitigation.",
    time: "47m",
    likes: 2840,
    url: "https://x.com/search?q=from:TheHackersNews%20Ivanti%20zero-day",
  },
  {
    id: "2",
    author: "Brian Krebs",
    handle: "@briankrebs",
    text: "Supply chain compromise hits popular npm package. Malware in 'color.js' variant affecting thousands of builds.",
    time: "2h",
    likes: 1650,
    url: "https://x.com/search?q=from:briankrebs%20color.js%20npm",
  },
  {
    id: "3",
    author: "CISA",
    handle: "@CISAgov",
    text: "New KEV additions: actively exploited flaws in Apache, Microsoft, and Cisco products. Update now.",
    time: "4h",
    likes: 920,
    url: "https://x.com/search?q=from:CISAgov%20KEV",
  },
  {
    id: "4",
    author: "Dark Reading",
    handle: "@DarkReading",
    text: "Ransomware gang claims breach of major hospital network. 1.2M patient records at risk.",
    time: "6h",
    likes: 710,
    url: "https://x.com/search?q=from:DarkReading%20ransomware",
  },
  {
    id: "5",
    author: "BleepingComputer",
    handle: "@BleepinComputer",
    text: "New LockBit variant evades EDR using BYOVD technique. Researchers detail TTPs.",
    time: "9h",
    likes: 1340,
    url: "https://x.com/search?q=from:BleepinComputer%20LockBit",
  },
  {
    id: "6",
    author: "Kaspersky Securelist",
    handle: "@Securelist",
    text: "Sandworm-linked group deploying new wiper malware against Ukrainian critical infrastructure.",
    time: "13h",
    likes: 580,
    url: "https://x.com/search?q=from:Securelist%20Sandworm",
  },
];

export function TrendingOnX({ className }: { className?: string }) {
  const [posts] = useState<XPost[]>(mockPosts);

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between px-1">
        <div>
          <span className="text-sm font-semibold tracking-tight text-[#B8A16B]">TRENDING ON X</span>
          <span className="ml-2 text-xs font-mono uppercase tracking-[1.5px] text-muted-foreground">Cyber</span>
        </div>
        <a 
          href="https://x.com/search?q=cybersecurity%20OR%20ransomware%20OR%20%22zero%20day%22" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          View more <ExternalLink className="size-3" />
        </a>
      </div>

      <div className="space-y-3">
        {posts.slice(0, 5).map((post) => (
          <a
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block border-b border-[#2a2a2a] pb-3 last:border-b-0 last:pb-0 hover:border-[#B8A16B] hover:bg-[#111] cursor-pointer transition-all duration-150"
          >
            <div className="flex items-center justify-between text-[10px] mb-1 text-[#6b6b6b]">
              <div className="flex items-center gap-1">
                <span className="font-medium text-foreground group-hover:text-[#B8A16B]">{post.author}</span>
                <span className="text-[#B8A16B]/60">@{post.handle.replace("@", "")}</span>
              </div>
              <span className="tabular-nums text-[#B8A16B]/70">{post.time}</span>
            </div>

            <p className="text-sm leading-tight text-foreground line-clamp-2 group-hover:text-[#f5f5f5] transition-colors">
              {post.text}
            </p>

            <div className="mt-1 text-[10px] text-[#6b6b6b]">
              {post.likes.toLocaleString()} engagements
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
