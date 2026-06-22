import Link from 'next/link';
import type { Metadata } from 'next';

const SITE_URL = "https://threatwire.app";

export const metadata: Metadata = {
  title: "Support ThreatWire",
  description:
    "Support independent, high-quality, ad-light cybersecurity intelligence. Your contributions keep ThreatWire free, focused, and accessible for everyone.",
  alternates: {
    canonical: `${SITE_URL}/donate`,
  },
  openGraph: {
    title: "Support ThreatWire | ThreatWire",
    description:
      "Help keep ThreatWire independent and ad-light. Choose a tier and sustain high-signal cybersecurity reporting.",
    url: `${SITE_URL}/donate`,
    siteName: "ThreatWire",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Support ThreatWire | ThreatWire",
    description:
      "Help keep ThreatWire independent and ad-light. Choose a tier and sustain high-signal cybersecurity reporting.",
  },
};

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] font-sans">
      {/* Simple premium masthead */}
      <header className="border-b border-[#2a2a2a] bg-[#0a0a0a] sticky top-0 z-50">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 flex h-16 items-center justify-between">
          <Link href="/" className="masthead-logo text-2xl">THREAT<span className="wire">WIRE</span></Link>
          <nav className="flex items-center gap-6 text-xs uppercase tracking-[1.5px] text-[#a3a3a3]">
            <Link href="/" className="hover:text-[#B8A16B] transition-colors">Home</Link>
            <Link href="/donate" className="text-[#B8A16B]">Support</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 sm:px-8 py-16">
        {/* Headline */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="hero-title text-4xl sm:text-5xl mb-4">
            Support independent cybersecurity intelligence
          </h1>
          <p className="text-xl text-[#c8c8c8]">
            ThreatWire exists to deliver high-quality, ad-light, independent analysis.
            Your support keeps the signal strong, the noise out, and the reporting free for everyone.
          </p>
        </div>

        {/* Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* $50 */}
          <div className="bg-[#111] border border-[#2a2a2a] p-6 rounded-lg flex flex-col">
            <div className="text-[#B8A16B] text-sm tracking-[2px] mb-1">SUPPORTER</div>
            <div className="text-4xl font-semibold tracking-tight mb-1">$50</div>
            <div className="text-[#a3a3a3] mb-4">one-time</div>
            <p className="text-sm text-[#c8c8c8] flex-1">
              Your gift helps fund in-depth reporting and keeps ThreatWire ad-light for the entire community.
            </p>
            <a 
              href="https://www.buymeacoffee.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-6 block text-center bg-[#B8A16B] text-[#0a0a0a] py-2.5 rounded font-medium hover:bg-[#d4c4a3] transition-colors"
            >
              Support on Buy Me a Coffee
            </a>
          </div>

          {/* $100 */}
          <div className="bg-[#111] border border-[#2a2a2a] p-6 rounded-lg flex flex-col">
            <div className="text-[#B8A16B] text-sm tracking-[2px] mb-1">PREMIUM SUPPORTER</div>
            <div className="text-4xl font-semibold tracking-tight mb-1">$100</div>
            <div className="text-[#a3a3a3] mb-4">one-time</div>
            <p className="text-sm text-[#c8c8c8] flex-1">
              Premium supporters directly sustain our ability to cover complex threats and emerging technologies without compromise.
            </p>
            <a 
              href="https://www.buymeacoffee.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-6 block text-center bg-[#B8A16B] text-[#0a0a0a] py-2.5 rounded font-medium hover:bg-[#d4c4a3] transition-colors"
            >
              Support on Buy Me a Coffee
            </a>
          </div>

          {/* $250 */}
          <div className="bg-[#111] border border-[#2a2a2a] p-6 rounded-lg flex flex-col">
            <div className="text-[#B8A16B] text-sm tracking-[2px] mb-1">EXECUTIVE SUPPORTER</div>
            <div className="text-4xl font-semibold tracking-tight mb-1">$250</div>
            <div className="text-[#a3a3a3] mb-4">one-time</div>
            <p className="text-sm text-[#c8c8c8] flex-1">
              Executive support enables deeper investigations and ensures ThreatWire remains a trusted, independent voice for years to come.
            </p>
            <a 
              href="https://www.buymeacoffee.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-6 block text-center bg-[#B8A16B] text-[#0a0a0a] py-2.5 rounded font-medium hover:bg-[#d4c4a3] transition-colors"
            >
              Support on Buy Me a Coffee
            </a>
          </div>

          {/* $500+ */}
          <div className="bg-[#111] border border-[#2a2a2a] p-6 rounded-lg flex flex-col">
            <div className="text-[#B8A16B] text-sm tracking-[2px] mb-1">STRATEGIC PARTNER</div>
            <div className="text-4xl font-semibold tracking-tight mb-1">$500+</div>
            <div className="text-[#a3a3a3] mb-4">one-time or custom</div>
            <p className="text-sm text-[#c8c8c8] flex-1">
              Strategic partners help shape the future of independent threat intelligence. Contact us for tailored recognition and impact.
            </p>
            <a 
              href="https://www.buymeacoffee.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-6 block text-center bg-[#B8A16B] text-[#0a0a0a] py-2.5 rounded font-medium hover:bg-[#d4c4a3] transition-colors"
            >
              Support on Buy Me a Coffee
            </a>
            <a 
              href="mailto:support@threatwire.example?subject=Strategic%20Partnership" 
              className="mt-2 block text-center text-sm text-[#B8A16B] hover:text-[#d4c4a3] underline-offset-4 hover:underline"
            >
              Or donate via Stripe (contact us)
            </a>
          </div>
        </div>

        {/* Why support */}
        <div className="max-w-2xl mx-auto text-center text-sm text-[#a3a3a3]">
          Every contribution, no matter the size, helps ThreatWire remain independent, thorough, and accessible.
          Thank you for being part of the signal.
        </div>
      </main>

      {/* Minimal footer */}
      <footer className="border-t border-[#2a2a2a] py-8 text-center text-xs text-[#6b6b6b]">
        <div className="mx-auto max-w-5xl px-6">
          © ThreatWire • <a href="/" className="hover:text-[#B8A16B]">Back to ThreatWire</a>
        </div>
      </footer>
    </div>
  );
}
