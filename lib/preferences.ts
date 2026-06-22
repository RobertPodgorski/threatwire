"use client";

import { useState, useEffect } from "react";
import { sources } from "./sources";
import { UserPreferences, DEFAULT_PREFERENCES, Topic, Severity } from "@/types";

// Re-export for convenience
export { TOPICS, DEFAULT_PREFERENCES } from "@/types";
export type { UserPreferences, Topic, Severity };

const STORAGE_KEY = "threatwire-preferences";

function loadPreferences(): UserPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES, preferredSources: sources.map((s) => s.id) };

    const parsed = JSON.parse(raw) as Partial<UserPreferences>;

    // Migration / sanitization
    return {
      topics: Array.isArray(parsed.topics) ? (parsed.topics as Topic[]) : [],
      preferredSources: Array.isArray(parsed.preferredSources)
        ? parsed.preferredSources.filter((id) => sources.some((s) => s.id === id))
        : sources.map((s) => s.id),
      minSeverity: (["low", "medium", "high"] as Severity[]).includes(parsed.minSeverity as Severity)
        ? (parsed.minSeverity as Severity)
        : "medium",
    };
  } catch {
    return { ...DEFAULT_PREFERENCES, preferredSources: sources.map((s) => s.id) };
  }
}

function savePreferences(prefs: UserPreferences) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  // Notify other hook instances in the same tab
  window.dispatchEvent(new CustomEvent("preferences-updated"));
}

export function useUserPreferences() {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    // Safe default for SSR
    if (typeof window === "undefined") return DEFAULT_PREFERENCES;
    return loadPreferences();
  });

  // Load + cross-tab + same-tab sync
  useEffect(() => {
    const sync = () => {
      setPreferences(loadPreferences());
    };

    // Initial load (in case)
    sync();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) sync();
    };

    const handleCustom = () => sync();

    window.addEventListener("storage", handleStorage);
    window.addEventListener("preferences-updated", handleCustom);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("preferences-updated", handleCustom);
    };
  }, []);

  const updatePreferences = (partial: Partial<UserPreferences>) => {
    const updated: UserPreferences = {
      ...preferences,
      ...partial,
    };
    setPreferences(updated);
    savePreferences(updated);
  };

  const resetPreferences = () => {
    const reset = {
      ...DEFAULT_PREFERENCES,
      preferredSources: sources.map((s) => s.id),
    };
    setPreferences(reset);
    savePreferences(reset);
  };

  return {
    preferences,
    updatePreferences,
    resetPreferences,
  };
}

// Simple scoring helper for smart prioritization (pure function, easy to test)
export function scoreArticle(
  article: { title: string; excerpt: string; sourceId: string },
  prefs: UserPreferences
): number {
  if (!prefs.topics.length && prefs.preferredSources.length === 0) return 0;

  let score = 0;
  const text = `${article.title} ${article.excerpt}`.toLowerCase();

  // Strong boost for preferred sources
  if (prefs.preferredSources.includes(article.sourceId)) {
    score += 12;
  }

  // Topic matching
  const topicBoost = 7;
  prefs.topics.forEach((topic) => {
    const keywords = getTopicKeywords(topic);
    if (keywords.some((kw) => text.includes(kw))) {
      score += topicBoost;
    }
  });

  return score;
}

function getTopicKeywords(topic: Topic): string[] {
  const map: Record<Topic, string[]> = {
    "Ransomware": ["ransomware", "ransom"],
    "Zero-day Exploits": ["zero-day", "zero day", "0-day", "0day", "unpatched"],
    "Data Breaches": ["breach", "data breach", "leaked", "leak"],
    "Malware Campaigns": ["malware", "trojan", "botnet", "infostealer"],
    "Cloud Security": ["cloud", "aws", "azure", "gcp", "kubernetes", "container"],
    "Phishing & Social Engineering": ["phishing", "phish", "social engineering", "credential"],
    "Supply Chain Attacks": ["supply chain", "solarwinds", "dependency"],
    "APT & Nation-State": ["apt", "nation state", "state-sponsored", "espionage"],
    "Vulnerability Disclosure": ["vulnerability", "cve", "exploit", "disclosure"],
    "Insider Threats": ["insider", "employee", "privileged access"],
  };
  return map[topic] || [topic.toLowerCase()];
}
