import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ThreatWire",
    short_name: "ThreatWire",
    description: "Professional, fast cybersecurity news aggregator. Real-time feeds from trusted sources + CISA KEV.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0b0e",
    theme_color: "#0a0b0e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
    categories: ["news", "security", "productivity"],
  };
}
