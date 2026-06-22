import Parser from "rss-parser";
import { Article, Exploit, Source } from "@/types";
import { sources } from "./sources";

const parser = new Parser({
  customFields: {
    item: ["description", "content:encoded", "summary"],
  },
});

async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "ThreatWire/1.0 (+https://threatwire.app)",
        Accept: "application/rss+xml, application/xml, text/xml, application/json",
      },
    });
    clearTimeout(id);
    return res;
  } catch (e) {
    clearTimeout(id);
    throw e;
  }
}

async function parseRSSWithTimeout(url: string): Promise<any> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    // rss-parser accepts url and will internally fetch; we can't easily inject signal into it.
    // So we pre-fetch and pass string? But parser.parseURL does its own.
    // Workaround: use a small timeout promise race on the parse call.
    const feedPromise = parser.parseURL(url);
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Request timed out")), FETCH_TIMEOUT_MS)
    );
    return await Promise.race([feedPromise, timeoutPromise]);
  } finally {
    clearTimeout(timeout);
  }
}

const EXCERPT_LENGTH = 180;
const MAX_PER_SOURCE = 8; // Smaller to keep builds/responses fast
const FETCH_TIMEOUT_MS = 8500; // 8.5s per source max - fast fail

function computeKevSeverity(v: any): 'low' | 'medium' | 'high' {
  const text = `${v.shortDescription || ''} ${v.vulnerabilityName || ''} ${v.notes || ''}`.toLowerCase();
  const isRansomware = (v.knownRansomwareCampaignUse || '').toLowerCase() === 'known';

  // High priority signals
  if (
    isRansomware ||
    /zero.?day|0-day|remote code execution|\brce\b|arbitrary code|privilege escalation|supply.?chain|unauthenticated remote|wormable/i.test(text)
  ) {
    return 'high';
  }

  // Everything in KEV is at least medium by nature (actively exploited)
  return 'medium';
}

function cleanExcerpt(text: string | undefined): string {
  if (!text) return "";
  // Strip HTML tags and normalize whitespace
  const cleaned = text
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length <= EXCERPT_LENGTH) return cleaned;
  return cleaned.slice(0, EXCERPT_LENGTH - 1).trim() + "…";
}

function normalizeDate(dateStr: string | undefined): string {
  if (!dateStr) return new Date().toISOString();
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return new Date().toISOString();
  return d.toISOString();
}

export async function fetchRSSArticles(source: Source): Promise<Article[]> {
  try {
    const feed = await parseRSSWithTimeout(source.rssUrl);

    const items = (feed.items || []).slice(0, MAX_PER_SOURCE);

    return items.map((item: any, index: number) => {
      const pubDate = normalizeDate(item.pubDate || item.isoDate);
      const excerpt =
        cleanExcerpt(
          item.contentSnippet ||
            item.summary ||
            item.content ||
            item.description ||
            ""
        ) || "Read the full story on the source site.";

      const id = `${source.id}-${index}-${(item.link || item.guid || item.title || "").slice(-12)}`;

      return {
        id,
        title: item.title?.trim() || "Untitled",
        link: item.link || item.guid || "#",
        pubDate,
        source: source.name,
        sourceId: source.id,
        excerpt,
      };
    });
  } catch (error) {
    console.error(`[ThreatWire] Failed to fetch ${source.name}:`, error);
    return [];
  }
}

export async function fetchAllNews(): Promise<Article[]> {
  const results = await Promise.allSettled(
    sources.map((source) => fetchRSSArticles(source))
  );

  const allArticles: Article[] = [];

  results.forEach((result) => {
    if (result.status === "fulfilled") {
      allArticles.push(...result.value);
    }
  });

  // Sort by pubDate desc
  allArticles.sort((a, b) => (b.pubDate > a.pubDate ? 1 : -1));

  return allArticles;
}

export async function fetchKEV(): Promise<Exploit[]> {
  const KEV_URL =
    "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";

  try {
    const res = await fetchWithTimeout(KEV_URL, FETCH_TIMEOUT_MS);

    if (!res.ok) throw new Error(`KEV fetch failed: ${res.status}`);

    const data = await res.json();

    const vulnerabilities = data.vulnerabilities || [];

    // Sort by dateAdded desc, take most recent 10
    const sorted = [...vulnerabilities].sort((a: any, b: any) =>
      (b.dateAdded || "").localeCompare(a.dateAdded || "")
    );

    return sorted.slice(0, 10).map((v: any) => {
      const severity = computeKevSeverity(v);
      return {
        cveID: v.cveID || "N/A",
        vendorProject: v.vendorProject || "",
        product: v.product || "",
        vulnerabilityName: v.vulnerabilityName || "",
        dateAdded: v.dateAdded ? new Date(v.dateAdded).toISOString() : new Date().toISOString(),
        shortDescription: v.shortDescription || "",
        requiredAction: v.requiredAction,
        dueDate: v.dueDate,
        severity,
        knownRansomwareCampaignUse: v.knownRansomwareCampaignUse,
      };
    });
  } catch (error) {
    console.error("[ThreatWire] Failed to fetch CISA KEV:", error);
    return [];
  }
}
