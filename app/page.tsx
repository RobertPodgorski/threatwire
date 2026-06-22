import { fetchAllNews, fetchKEV } from "@/lib/fetchers";
import { ThreatWireClient } from "@/components/ThreatWireClient";
import { Preferences } from "@/components/Preferences";
import { RefreshCw, ExternalLink } from "lucide-react";
import { SourceIcon } from "@/components/SourceIcon";
import { generateSummary } from "@/lib/summarize";
import { TrendingOnX } from "@/components/TrendingOnX";
import { ShareBriefing } from "@/components/ShareBriefing";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { CopySummaryButton } from "@/components/CopySummaryButton";
import { ShareActions } from "@/components/ShareActions";
import type { Metadata } from "next";

// Force dynamic rendering
export const dynamic = "force-dynamic";

const SITE_URL = "https://threatwire.app";

export async function generateMetadata(): Promise<Metadata> {
  const articles = await fetchAllNews().catch(() => []);
  const leading = articles[0];

  const defaultTitle = "ThreatWire | Cybersecurity News Aggregator";
  const title = leading
    ? `${leading.title} | ThreatWire`
    : defaultTitle;

  const description = leading
    ? leading.excerpt?.slice(0, 155) || `Latest cybersecurity dispatch from ${leading.source}.`
    : "Curated, high-signal cybersecurity intelligence from trusted sources plus live CISA KEV. No noise. Just what matters.";

  return {
    title,
    description,
    alternates: {
      canonical: SITE_URL,
    },
    openGraph: {
      title,
      description,
      url: SITE_URL,
      siteName: "ThreatWire",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ThreatWirePage() {
  const [articles, exploits] = await Promise.all([
    fetchAllNews(),
    fetchKEV(),
  ]);

  const initialUpdatedAt = new Date().toISOString();

  // Pick a leading story for the elegant hero (first article or fallback)
  const leadingArticle = articles[0] || null;
  const leadingSummary = leadingArticle ? generateSummary(leadingArticle.title, leadingArticle.excerpt) : '';

  // Basic SEO structured data (NewsArticle for Leading Dispatch + top feed items)
  const topForLd = articles.slice(0, 5);
  const ldLeading = leadingArticle
    ? {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: leadingArticle.title,
        description: leadingSummary || leadingArticle.excerpt,
        datePublished: leadingArticle.pubDate,
        url: leadingArticle.link,
        publisher: {
          "@type": "Organization",
          name: leadingArticle.source,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": SITE_URL,
        },
      }
    : null;

  const ldFeed = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: topForLd.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "NewsArticle",
        headline: article.title,
        url: article.link,
        publisher: { "@type": "Organization", name: article.source },
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] font-sans">
      {/* Elegant Meridian-style Masthead */}
      <header className="masthead border-b border-[#2a2a2a] bg-[#0a0a0a] sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex h-24 items-center justify-between py-4">
            {/* Logo + Tagline Area - Premium Editorial Treatment */}
            <div className="flex items-center gap-5">
              <div className="flex flex-col">
                <div className="masthead-logo flex items-baseline">
                  THREAT<span className="wire">WIRE</span>
                </div>
                {/* Subtle gold decorative line */}
                <div className="h-px w-16 bg-[#B8A16B] mt-1.5 opacity-70" />
                <div className="masthead-tagline hidden md:block">A JOURNAL OF CYBERSECURITY INTELLIGENCE</div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs tracking-[1.5px] uppercase text-[#a3a3a3]">
              <div className="hidden lg:flex items-center gap-1.5">
                LIVE FROM THE SOURCES
              </div>
              <div className="h-3 w-px bg-[#2a2a2a]" />
              <a href="/feed.xml" className="hover:text-[#B8A16B] transition-colors" title="RSS Feed">RSS</a>
              <a href="/donate" className="hover:text-[#B8A16B] transition-colors">Support</a>
              <Preferences />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Top two-column: Leading Dispatch (hero) + Trending on X */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 pt-8 pb-10 border-b border-[#2a2a2a]">
          {/* Left: Leading Dispatch (hero) */}
          {leadingArticle && (
            <div className="lg:col-span-3 relative">
              {/* Strong left visual accent - thicker gold bar with gradient for premium cybersecurity feel */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#B8A16B]/20 via-[#B8A16B]/60 to-[#B8A16B]/20" />
              
              {/* Subtle side visual - faded shield icon for theme */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#B8A16B" strokeWidth="1" className="w-28 h-28">
                  <path d="M12 2L3 7v10c0 4.5 9 4.5 9 4.5s9 0 9-4.5V7l-9-5z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              
              <div className="pl-6">
                <div className="flex items-center gap-3 text-xs tracking-[2px] uppercase text-[#B8A16B] mb-4">
                  <span>LEADING DISPATCH</span>
                  <span className="h-px w-8 bg-[#B8A16B]/40" />
                  <div className="flex items-center gap-1.5">
                    <SourceIcon sourceId={leadingArticle.sourceId} className="w-4 h-4" />
                    <span>{leadingArticle.source}</span>
                  </div>
                </div>

                <a
                  href={leadingArticle.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <h1 className="hero-title leading-none mb-6 group-hover:text-[#B8A16B] transition-colors">
                    {leadingArticle.title}
                  </h1>
                </a>

                {leadingSummary && (
                  <div className="max-w-3xl mt-2 mb-5 pl-3 border-l border-[#222] text-[15px] leading-[1.6] text-[#9ca3af]">
                    {leadingSummary}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-[#2a2a2a] text-[8px]">
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <a
                      href={leadingArticle.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="read-link inline-flex items-center gap-0.5 whitespace-nowrap uppercase"
                    >
                      READ THE DISPATCH <ExternalLink className="size-2 flex-shrink-0" />
                    </a>
                    <span className="text-[7px] text-[#6b6b6b] whitespace-nowrap tracking-wider">
                      {new Date(leadingArticle.pubDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>

                  <div className="flex items-center gap-0.5 flex-shrink-0">
                    <CopySummaryButton
                      title={leadingArticle.title}
                      summary={leadingSummary}
                      link={leadingArticle.link}
                    />

                    <div className="flex items-center gap-px pl-1 border-l border-[#2a2a2a]">
                      <ShareActions url={leadingArticle.link} title={leadingArticle.title} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Right: Trending on X */}
          <div className="lg:col-span-2">
            <TrendingOnX className="h-full" />
          </div>
        </div>

        {/* Prominent Share this briefing */}
        <div className="pt-6 pb-8">
          <ShareBriefing />
        </div>

        {/* The Feed + Sidebar */}
        <ThreatWireClient
          initialArticles={articles}
          initialExploits={exploits}
          initialUpdatedAt={initialUpdatedAt}
        />

        {/* Structured data for SEO (Leading Dispatch + main feed) */}
        {ldLeading && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(ldLeading) }}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFeed) }}
        />
      </main>

      {/* Elegant Footer */}
      <footer className="border-t border-[#2a2a2a] mt-16 py-10">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="text-sm font-semibold tracking-tight mb-2">ThreatWire</div>
            <p className="text-sm text-[#a3a3a3] max-w-sm">
              Independent, high-signal cybersecurity intelligence. No noise. Just what matters.
            </p>
            <div className="mt-4 flex gap-4 text-xs">
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#B8A16B]">X</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#B8A16B]">LinkedIn</a>
              <a href="/feed.xml" className="hover:text-[#B8A16B]">RSS</a>
              <a href="/donate" className="hover:text-[#B8A16B]">Support ThreatWire</a>
            </div>
          </div>

          <div>
            <NewsletterSignup />
          </div>
        </div>

        <div className="mt-10 text-center text-xs text-[#6b6b6b] tracking-widest">
          © ThreatWire • Independent • Curated • CISA KEV data © CISA
        </div>
      </footer>
    </div>
  );
}

