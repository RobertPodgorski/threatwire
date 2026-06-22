"use client";

import { useState, useEffect, useCallback } from "react";
import { Article, Exploit } from "@/types";

const ARTICLES_KEY = "threatwire-bookmarks-articles";
const EXPLOITS_KEY = "threatwire-bookmarks-exploits";

export function useBookmarks() {
  const [bookmarkedArticles, setBookmarkedArticles] = useState<Article[]>([]);
  const [bookmarkedExploits, setBookmarkedExploits] = useState<Exploit[]>([]);

  // Load from localStorage
  useEffect(() => {
    try {
      const savedArticles = localStorage.getItem(ARTICLES_KEY);
      if (savedArticles) {
        setBookmarkedArticles(JSON.parse(savedArticles));
      }
      const savedExploits = localStorage.getItem(EXPLOITS_KEY);
      if (savedExploits) {
        setBookmarkedExploits(JSON.parse(savedExploits));
      }
    } catch (e) {
      console.warn("Failed to load bookmarks from localStorage", e);
    }
  }, []);

  // Save articles to localStorage
  const saveArticles = useCallback((articles: Article[]) => {
    try {
      localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
    } catch (e) {
      console.warn("Failed to save article bookmarks", e);
    }
  }, []);

  // Save exploits
  const saveExploits = useCallback((exploits: Exploit[]) => {
    try {
      localStorage.setItem(EXPLOITS_KEY, JSON.stringify(exploits));
    } catch (e) {
      console.warn("Failed to save exploit bookmarks", e);
    }
  }, []);

  const toggleArticleBookmark = useCallback((article: Article) => {
    setBookmarkedArticles((prev) => {
      const exists = prev.some((a) => a.link === article.link);
      let updated: Article[];
      if (exists) {
        updated = prev.filter((a) => a.link !== article.link);
      } else {
        updated = [...prev, article];
      }
      saveArticles(updated);
      return updated;
    });
  }, [saveArticles]);

  const toggleExploitBookmark = useCallback((exploit: Exploit) => {
    setBookmarkedExploits((prev) => {
      const exists = prev.some((e) => e.cveID === exploit.cveID);
      let updated: Exploit[];
      if (exists) {
        updated = prev.filter((e) => e.cveID !== exploit.cveID);
      } else {
        updated = [...prev, exploit];
      }
      saveExploits(updated);
      return updated;
    });
  }, [saveExploits]);

  const isArticleBookmarked = useCallback((article: Article) => {
    return bookmarkedArticles.some((a) => a.link === article.link);
  }, [bookmarkedArticles]);

  const isExploitBookmarked = useCallback((exploit: Exploit) => {
    return bookmarkedExploits.some((e) => e.cveID === exploit.cveID);
  }, [bookmarkedExploits]);

  return {
    bookmarkedArticles,
    bookmarkedExploits,
    toggleArticleBookmark,
    toggleExploitBookmark,
    isArticleBookmarked,
    isExploitBookmarked,
  };
}
