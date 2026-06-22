export interface Source {
  id: string;
  name: string;
  rssUrl: string;
  website: string;
}

export interface Article {
  id: string;
  title: string;
  link: string;
  pubDate: string; // ISO string
  source: string;
  sourceId: string;
  excerpt: string;
}

export interface Exploit {
  cveID: string;
  vendorProject: string;
  product: string;
  vulnerabilityName: string;
  dateAdded: string; // ISO
  shortDescription: string;
  requiredAction?: string;
  dueDate?: string;
  severity: 'low' | 'medium' | 'high';
  knownRansomwareCampaignUse?: string;
}

export type Severity = 'low' | 'medium' | 'high';

export const TOPICS = [
  "Ransomware",
  "Zero-day Exploits",
  "Data Breaches",
  "Malware Campaigns",
  "Cloud Security",
  "Phishing & Social Engineering",
  "Supply Chain Attacks",
  "APT & Nation-State",
  "Vulnerability Disclosure",
  "Insider Threats",
] as const;

export type Topic = typeof TOPICS[number];

export interface UserPreferences {
  topics: Topic[];
  preferredSources: string[];   // source ids that should be prioritized
  minSeverity: Severity;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  topics: [],
  preferredSources: [], // empty = no source preference (all treated equal for scoring)
  minSeverity: "medium",
};

export interface AggregatedNewsResponse {
  articles: Article[];
  updatedAt: string;
}

export interface KEVResponse {
  exploits: Exploit[];
  updatedAt: string;
}
