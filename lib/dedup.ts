import { Article } from "@/types";

export function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    // Remove common tracking params
    const trackingParams = [
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
      'fbclid', 'gclid', 'msclkid', 'ref', 'source', 'campaign', 'mc_cid', 'mc_eid'
    ];
    trackingParams.forEach(param => u.searchParams.delete(param));
    // Remove trailing slash from path (except root)
    let pathname = u.pathname;
    if (pathname.length > 1 && pathname.endsWith('/')) {
      pathname = pathname.slice(0, -1);
    }
    // Reconstruct without hash (usually not needed for dedup)
    return `${u.origin}${pathname}${u.search}`.toLowerCase();
  } catch {
    // Fallback for invalid URLs
    return url.toLowerCase().replace(/\/$/, '').replace(/#.*$/, '');
  }
}

export function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function titleSimilarity(title1: string, title2: string): number {
  const n1 = normalizeTitle(title1);
  const n2 = normalizeTitle(title2);
  if (n1 === n2) return 1.0;
  if (n1.length === 0 || n2.length === 0) return 0;
  if (n1.includes(n2) || n2.includes(n1)) return 0.95;
  // Word overlap (Jaccard)
  const words1 = new Set(n1.split(' ').filter(w => w.length > 2));
  const words2 = new Set(n2.split(' ').filter(w => w.length > 2));
  if (words1.size === 0 || words2.size === 0) return 0;
  const intersection = new Set([...words1].filter(x => words2.has(x)));
  const union = new Set([...words1, ...words2]);
  return intersection.size / union.size;
}

export function deduplicateArticles(articles: Article[]): Article[] {
  if (!articles.length) return [];

  const used = new Set<number>();
  const deduped: Article[] = [];

  for (let i = 0; i < articles.length; i++) {
    if (used.has(i)) continue;

    const group: Article[] = [articles[i]];
    used.add(i);

    const normUrl1 = normalizeUrl(articles[i].link);
    const normTitle1 = normalizeTitle(articles[i].title);

    for (let j = i + 1; j < articles.length; j++) {
      if (used.has(j)) continue;

      const normUrl2 = normalizeUrl(articles[j].link);
      const normTitle2 = normalizeTitle(articles[j].title);

      let isDup = false;

      // Exact URL match after normalization
      if (normUrl1 === normUrl2 && normUrl1.length > 10) {
        isDup = true;
      }
      // High title similarity
      else if (titleSimilarity(normTitle1, normTitle2) > 0.82) {
        isDup = true;
      }

      if (isDup) {
        group.push(articles[j]);
        used.add(j);
      }
    }

    // Pick the "best" version from the group
    // Criteria: longest excerpt (more content), prefer certain sources if tie
    const best = group.sort((a, b) => {
      const lenA = (a.excerpt || '').length;
      const lenB = (b.excerpt || '').length;
      if (lenA !== lenB) return lenB - lenA;
      // Tiebreaker: prefer sources known for original reporting
      const prefOrder = ['bleepingcomputer', 'krebs', 'thehackernews', 'darkreading', 'sansisc', 'securelist', 'sophos'];
      const idxA = prefOrder.indexOf(a.sourceId);
      const idxB = prefOrder.indexOf(b.sourceId);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    })[0];

    deduped.push(best);
  }

  // Sort by date desc again (in case)
  deduped.sort((a, b) => (b.pubDate > a.pubDate ? 1 : -1));

  return deduped;
}
