export function generateSummary(title: string, excerpt: string): string {
  if (!excerpt || excerpt.trim().length < 10) {
    return title ? `${title}. This report highlights ongoing cybersecurity developments that organizations should monitor closely.` : '';
  }

  const cleanExcerpt = excerpt.replace(/\s+/g, ' ').trim();

  // Extract sentences
  const sentences = cleanExcerpt
    .match(/[^.!?]+[.!?]+/g)
    ?.map(s => s.trim())
    .filter(s => s.length > 15) || [cleanExcerpt];

  // Prioritize sentences that overlap with title keywords and are informative
  const titleLower = title.toLowerCase();
  const titleKeywords = titleLower
    .split(/[\s,;:]+/)
    .filter(w => w.length > 3 && !['the', 'and', 'for', 'with', 'that', 'this'].includes(w));

  const scoredSentences = sentences.map((sentence, index) => {
    const sLower = sentence.toLowerCase();
    let score = 0;

    // Position bias (earlier sentences often more important in news)
    score += Math.max(0, 3 - index) * 0.8;

    // Keyword overlap with title
    titleKeywords.forEach(kw => {
      if (sLower.includes(kw)) score += 2;
    });

    // Bonus for key cyber terms
    if (sLower.includes('vulnerab') || sLower.includes('exploit') || sLower.includes('attack') || 
        sLower.includes('ransom') || sLower.includes('breach') || sLower.includes('campaign')) {
      score += 1.5;
    }

    // Length preference (not too short, not too long)
    const len = sentence.length;
    if (len > 40 && len < 180) score += 1;

    return { sentence, score };
  });

  // Sort by score and take top 2-3
  const topSentences = scoredSentences
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(item => item.sentence);

  let summary = topSentences.join(' ');

  // Ensure proper ending
  if (!/[.!?]$/.test(summary)) {
    summary += '.';
  }

  // Add a concise "why it matters" sentence if the summary is on the shorter side
  if (topSentences.length <= 2) {
    const matterPhrase = ' This underscores the need for timely patching and monitoring in affected environments.';
    if (summary.length + matterPhrase.length < 420) {
      summary += matterPhrase;
    }
  }

  // Keep it concise (target 2-4 sentences, under ~380 chars)
  if (summary.length > 380) {
    summary = summary.substring(0, 377).trim() + '...';
  }

  return summary;
}

export function generateExploitSummary(exploit: {
  cveID: string;
  vendorProject: string;
  product: string;
  vulnerabilityName: string;
  shortDescription: string;
  requiredAction?: string;
}): string {
  const desc = exploit.shortDescription || exploit.vulnerabilityName || '';
  const base = desc.split(/[.!?]/)[0].trim();

  let summary = `${exploit.cveID} impacts ${exploit.product} from ${exploit.vendorProject}.`;

  if (base && base.length > 10) {
    summary += ` ${base}.`;
  } else if (exploit.vulnerabilityName) {
    summary += ` ${exploit.vulnerabilityName}.`;
  }

  if (exploit.requiredAction) {
    summary += ` CISA recommends: ${exploit.requiredAction.split(/[.!?]/)[0].trim()}.`;
  } else {
    summary += ' This is actively exploited in the wild and should be prioritized for remediation.';
  }

  // Keep to one strong sentence if too long
  if (summary.length > 220) {
    summary = summary.substring(0, 217).trim() + '...';
  }

  return summary;
}
