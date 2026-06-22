import { fetchAllNews } from "@/lib/fetchers";
import { generateSummary } from "@/lib/summarize";

export async function GET() {
  const articles = await fetchAllNews();
  const siteUrl = "http://localhost:3000"; // Update for production

  const rssItems = articles.slice(0, 20).map((article) => {
    const summary = generateSummary(article.title, article.excerpt);
    const pubDate = new Date(article.pubDate).toUTCString();

    return `
      <item>
        <title><![CDATA[${article.title}]]></title>
        <link>${article.link}</link>
        <description><![CDATA[${summary}]]></description>
        <pubDate>${pubDate}</pubDate>
        <guid isPermaLink="false">${article.link}</guid>
        <source url="${siteUrl}">${article.source}</source>
      </item>
    `;
  }).join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ThreatWire</title>
    <link>${siteUrl}</link>
    <description>Curated cybersecurity intelligence. No noise. Just signal.</description>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${rssItems}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "max-age=3600, s-maxage=3600",
    },
  });
}
