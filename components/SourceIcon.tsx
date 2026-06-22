import { cn } from "@/lib/utils";

interface SourceIconProps {
  sourceId: string;
  className?: string;
}

export function SourceIcon({ sourceId, className }: SourceIconProps) {
  const base = "w-4 h-4 text-[#B8A16B] flex-shrink-0";
  const combined = cn(base, className);

  switch (sourceId) {
    case "thehackernews":
      // Code / hacker flow - elegant brackets with center
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <path d="M8 8l-4 4 4 4M16 16l4-4-4-4" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "krebs":
      // Shield with check - security
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <path d="M12 2L3 7v10c0 4.5 9 4.5 9 4.5s9 0 9-4.5V7l-9-5z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "darkreading":
      // Eye - reading / insight
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "sansisc":
      // Lightning bolt - storm / ISC
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
        </svg>
      );
    case "securelist":
      // Lock - security list
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    case "sophos":
      // Shield variant - protection
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <path d="M12 2L3 7v10c0 4.5 9 4.5 9 4.5s9 0 9-4.5V7l-9-5z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case "bleepingcomputer":
      // Bug / computer icon
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <path d="M12 6v12M9 9l-3 3 3 3M15 9l3 3-3 3" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "cisa":
      // Shield for CISA KEV
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <path d="M12 2L3 7v10c0 4.5 9 4.5 9 4.5s9 0 9-4.5V7l-9-5z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={combined}
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
  }
}
