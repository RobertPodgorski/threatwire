import { Source } from "@/types";

export const sources: Source[] = [
  {
    id: "thehackernews",
    name: "The Hacker News",
    rssUrl: "https://feeds.feedburner.com/TheHackersNews",
    website: "https://thehackernews.com",
  },
  {
    id: "krebs",
    name: "Krebs on Security",
    rssUrl: "https://krebsonsecurity.com/feed/",
    website: "https://krebsonsecurity.com",
  },
  {
    id: "darkreading",
    name: "Dark Reading",
    rssUrl: "https://www.darkreading.com/rss/all.xml",
    website: "https://www.darkreading.com",
  },
  {
    id: "sansisc",
    name: "SANS ISC",
    rssUrl: "https://isc.sans.edu/rssfeed_full.xml",
    website: "https://isc.sans.edu",
  },
  {
    id: "securelist",
    name: "Securelist",
    rssUrl: "https://securelist.com/feed/",
    website: "https://securelist.com",
  },
  {
    id: "sophos",
    name: "Sophos",
    rssUrl: "https://news.sophos.com/en-us/feed/",
    website: "https://news.sophos.com",
  },
  {
    id: "bleepingcomputer",
    name: "BleepingComputer",
    rssUrl: "https://www.bleepingcomputer.com/feed/",
    website: "https://www.bleepingcomputer.com",
  },
];

export const sourceIds = sources.map((s) => s.id);

export function getSourceById(id: string): Source | undefined {
  return sources.find((s) => s.id === id);
}
