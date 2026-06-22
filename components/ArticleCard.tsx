import { useState } from "react";
import { Article } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { ExternalLink, Bookmark } from "lucide-react";
import { SourceIcon } from "./SourceIcon";
import { generateSummary } from "@/lib/summarize";
import { useBookmarks } from "@/lib/useBookmarks";
import { CopySummaryButton } from "./CopySummaryButton";
import { ShareActions } from "./ShareActions";

interface ArticleCardProps {
  article: Article;
  className?: string;
}

const sourceAccent = "border-l-[#B8A16B]/70"; // subtle gold accent line for all cards, icons distinguish sources

export function ArticleCard({ article, className }: ArticleCardProps) {
  const timeAgo = formatDistanceToNow(new Date(article.pubDate), { addSuffix: true });
  const accent = sourceAccent;
  const summary = generateSummary(article.title, article.excerpt);

  const { toggleArticleBookmark, isArticleBookmarked } = useBookmarks();
  const isBookmarked = isArticleBookmarked(article);

  const shareUrl = article.link;
  const shareTitle = article.title;

  return (
    <article className={cn("editorial-card group flex flex-col p-6 border-l-[2.5px]", accent, className)}>
      <div className="flex items-center justify-between mb-3">
        <div className="card-source flex items-center">
          <SourceIcon sourceId={article.sourceId} className="w-4 h-4 mr-1.5" />
          {article.source}
        </div>
        <div className="flex items-center gap-2">
          <time className="meta">{timeAgo}</time>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleArticleBookmark(article);
            }}
            className="text-[#B8A16B] hover:text-[#d4c4a3] transition-colors"
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark for later"}
            title={isBookmarked ? "Remove bookmark" : "Save for later"}
          >
            <Bookmark className={`size-4 ${isBookmarked ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>

      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block mb-3"
      >
        <h2 className="card-title group-hover:text-[#B8A16B] transition-colors line-clamp-3">
          {article.title}
        </h2>
      </a>

      {summary && (
        <div className="mt-3 mb-5 pl-3 border-l border-[#222] text-[13px] leading-[1.6] text-[#9ca3af]">
          {summary}
        </div>
      )}

      <div className="flex-1" />

      <div className="flex items-center justify-between pt-3 border-t border-[#2a2a2a] text-[8px]">
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="read-link inline-flex items-center gap-0.5 whitespace-nowrap"
          >
            READ <ExternalLink className="size-2 flex-shrink-0" />
          </a>
          <time className="text-[7px] text-[#6b6b6b] whitespace-nowrap tracking-wider">
            {new Date(article.pubDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </time>
        </div>

        <div className="flex items-center gap-0.5 flex-shrink-0">
          <CopySummaryButton
            title={article.title}
            summary={summary}
            link={article.link}
          />

          <div className="flex items-center gap-px pl-1 border-l border-[#2a2a2a]">
            <ShareActions url={shareUrl} title={shareTitle} />
          </div>
        </div>
      </div>
    </article>
  );
}
