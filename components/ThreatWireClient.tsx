"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { Article, Exploit } from "@/types";
import { sources } from "@/lib/sources";
import { ArticleCard } from "@/components/ArticleCard";
import { CriticalExploits } from "@/components/CriticalExploits";
import { SearchBar } from "@/components/SearchBar";
import { SourceFilter } from "@/components/SourceFilter";
import { RefreshButton } from "@/components/RefreshButton";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { cn } from "@/lib/utils";
import { useUserPreferences, scoreArticle } from "@/lib/preferences";
import { deduplicateArticles } from "@/lib/dedup";
import { useBookmarks } from "@/lib/useBookmarks";
import { Bookmark } from "lucide-react";

interface ThreatWireClientProps {
  initialArticles: Article[];
  initialExploits: Exploit[];
  initialUpdatedAt: string;
}

export function ThreatWireClient({
  initialArticles,
  initialExploits,
  initialUpdatedAt,
}: ThreatWireClientProps) {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [exploits, setExploits] = useState<Exploit[]>(initialExploits);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSources, setActiveSources] = useState<string[]>([]); // toolbar quick filter
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isAutoRefreshing, setIsAutoRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(initialUpdatedAt);
  const [showBookmarks, setShowBookmarks] = useState(false);

  const { preferences } = useUserPreferences();
  const { bookmarkedArticles, bookmarkedExploits } = useBookmarks();

  // Auto-refresh every 5 minutes (background, non-intrusive)
  const AUTO_REFRESH_MS = 5 * 60 * 1000;

  const performRefresh = useCallback(async (auto = false) => {
    if (auto) {
      setIsAutoRefreshing(true);
    } else {
      setIsRefreshing(true);
    }

    try {
      const [newsRes, kevRes] = await Promise.all([
        fetch("/api/news", { cache: "no-store" }).then((r) => r.json()),
        fetch("/api/kev", { cache: "no-store" }).then((r) => r.json()),
      ]);

      if (newsRes.articles) setArticles(newsRes.articles);
      if (kevRes.exploits) setExploits(kevRes.exploits);

      const newUpdated = newsRes.updatedAt || new Date().toISOString();
      setLastUpdated(newUpdated);
    } catch (err) {
      console.error("Refresh failed", err);
    } finally {
      if (auto) {
        setIsAutoRefreshing(false);
      } else {
        setIsRefreshing(false);
      }
    }
  }, []);

  // Auto refresh interval
  useEffect(() => {
    const id = setInterval(() => {
      performRefresh(true);
    }, AUTO_REFRESH_MS);

    return () => clearInterval(id);
  }, [performRefresh]);

  const handleRefresh = () => {
    performRefresh(false);
  };

  // === Smart prioritization + existing filters ===
  const displayArticles = useMemo(() => {
    // Deduplicate first (across all sources)
    let result = deduplicateArticles(articles);

    // 1. Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.source.toLowerCase().includes(q)
      );
    }

    // 2. Hard source filter from toolbar (still fully functional)
    if (activeSources.length > 0) {
      result = result.filter((a) => activeSources.includes(a.sourceId));
    }

    // 3. Smart prioritization when user has preferences
    const hasPrefs =
      preferences.topics.length > 0 || preferences.preferredSources.length > 0;

    if (hasPrefs) {
      const scored = result.map((article) => ({
        article,
        score: scoreArticle(article, preferences),
      }));

      scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        // tie-break by recency
        return b.article.pubDate.localeCompare(a.article.pubDate);
      });

      return scored.map((s) => s.article);
    }

    // 4. Default recency sort (if no scoring applied)
    result.sort((a, b) => b.pubDate.localeCompare(a.pubDate));
    return result;
  }, [articles, searchTerm, activeSources, preferences]);

  // Filtered exploits for the sidebar based on user minSeverity preference
  const displayExploits = useMemo(() => {
    return exploits.filter((e) => {
      const rank = { low: 0, medium: 1, high: 2 }[e.severity] ?? 1;
      const min = { low: 0, medium: 1, high: 2 }[preferences.minSeverity] ?? 1;
      return rank >= min;
    });
  }, [exploits, preferences.minSeverity]);

  const isPersonalized =
    preferences.topics.length > 0 || preferences.preferredSources.length > 0;

  const toggleSource = (sourceId: string) => {
    setActiveSources((prev) =>
      prev.includes(sourceId)
        ? prev.filter((id) => id !== sourceId)
        : [...prev, sourceId]
    );
  };

  const clearFilters = () => {
    setActiveSources([]);
    setSearchTerm("");
  };

  const totalSourcesActive = activeSources.length === 0 ? sources.length : activeSources.length;

  return (
    <div className="pt-8 pb-16">
      {/* Elegant controls bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-y-4 pb-6 border-b border-[#2a2a2a] mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <SourceFilter
            activeSources={activeSources}
            onToggle={toggleSource}
            onClear={clearFilters}
          />
        </div>

        <div className="flex items-center gap-4 text-sm">
          <button
            onClick={() => setShowBookmarks(!showBookmarks)}
            className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#B8A16B] hover:text-[#d4c4a3] border border-[#2a2a2a] px-3 py-1 rounded transition-colors"
          >
            <Bookmark className="size-3.5" />
            Bookmarks <span className="text-[#6b6b6b]">({bookmarkedArticles.length + bookmarkedExploits.length})</span>
          </button>

          <RefreshButton
            onRefresh={handleRefresh}
            isLoading={isRefreshing}
            lastUpdated={lastUpdated}
          />

          {isAutoRefreshing && (
            <div className="flex items-center gap-2 text-[11px] tracking-widest text-[#B8A16B] font-mono">
              <span className="inline-block h-1 w-1 bg-[#B8A16B] animate-pulse rounded-full" /> UPDATING
            </div>
          )}

          <div className="text-[#6b6b6b] text-xs tracking-widest pl-2 border-l border-[#2a2a2a]">
            {displayArticles.length} DISPATCHES • {totalSourcesActive} SOURCES
            {isPersonalized && <span className="ml-2 text-[#B8A16B]">PERSONALIZED</span>}
          </div>
        </div>
      </div>

      {showBookmarks ? (
        <div className="pt-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold tracking-tight inline">Bookmarks</h2>
              <span className="ml-2 text-xs text-muted-foreground">({bookmarkedArticles.length + bookmarkedExploits.length} saved)</span>
            </div>
            <button
              onClick={() => setShowBookmarks(false)}
              className="text-xs uppercase tracking-widest text-[#B8A16B] hover:text-[#d4c4a3]"
            >
              Back to feed →
            </button>
          </div>

          {bookmarkedArticles.length === 0 && bookmarkedExploits.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No bookmarks yet.<br />
              Click the bookmark icon on any article or exploit to save it here.
            </div>
          ) : (
            <>
              {bookmarkedArticles.length > 0 && (
                <div className="mb-10">
                  <h3 className="section-title mb-4">Saved Articles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bookmarkedArticles.map((article) => (
                      <ArticleCard key={article.link} article={article} />
                    ))}
                  </div>
                </div>
              )}

              {bookmarkedExploits.length > 0 && (
                <div>
                  <h3 className="section-title mb-4">Saved Critical Exploits</h3>
                  <div className="bg-[#111] border border-[#2a2a2a] p-6">
                    {bookmarkedExploits.map((exploit, idx) => {
                      const nvdLink = `https://nvd.nist.gov/vuln/detail/${exploit.cveID}`;
                      const timeAgo = new Date(exploit.dateAdded).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
                      return (
                        <div key={idx} className="sidebar-item group flex flex-col last:border-b-0 last:pb-0">
                          <div className="flex justify-between text-[11px] text-[#6b6b6b]">
                            <a href={nvdLink} target="_blank" rel="noopener noreferrer" className="font-mono text-[#B8A16B] group-hover:underline">
                              {exploit.cveID}
                            </a>
                            <span>{timeAgo}</span>
                          </div>
                          <a href={nvdLink} target="_blank" rel="noopener noreferrer" className="mt-1 leading-tight text-[#e5e5e5] group-hover:text-[#B8A16B] transition-colors">
                            {exploit.vulnerabilityName || exploit.product}
                          </a>
                          <div className="mt-1 text-[12px] text-[#a3a3a3] line-clamp-1 pr-4">
                            {exploit.shortDescription}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        /* Main editorial layout: 3-column grid + sidebar */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10">
        {/* The Feed — 3 column editorial grid */}
        <div className="lg:col-span-8">
          <h2 className="section-title mb-5">THE DISPATCH</h2>

          {displayArticles.length === 0 ? (
            <div className="border border-[#2a2a2a] bg-[#111] p-12 text-center text-[#a3a3a3]">
              No dispatches match your filters.<br />
              <button onClick={clearFilters} className="mt-3 text-[#B8A16B] underline underline-offset-4">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayArticles.map((article, index) => (
                <div key={article.id}>
                  <ArticleCard article={article} />
                  {(index + 1) % 5 === 0 && <div className="mt-6"><AdPlaceholder size="inline" /></div>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar — Critical Exploits (elegant list) */}
        <div className="lg:col-span-4">
          <div className="sticky top-6">
            <CriticalExploits exploits={displayExploits} minSeverity={preferences.minSeverity} />

            <div className="mt-8 text-[11px] text-[#6b6b6b] leading-relaxed border-t border-[#2a2a2a] pt-6">
              ThreatWire is an independent journal. All source material remains the property of the originating organizations.
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
