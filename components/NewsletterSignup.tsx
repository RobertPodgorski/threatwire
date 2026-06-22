"use client";

import { useState } from "react";

export function NewsletterSignup({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setMessage("You're in. Check your inbox for the first briefing.");
        setEmail("");
      } else {
        throw new Error("Subscription failed");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className={className}>
      <div className="text-sm font-semibold tracking-tight text-[#B8A16B] mb-2">
        Get the daily cyber intelligence briefing in your inbox. No noise. Just signal.
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          required
          className="flex-1 bg-[#111] border border-[#2a2a2a] px-3 py-2 text-sm placeholder:text-[#6b6b6b] focus:border-[#B8A16B] outline-none rounded"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-5 py-2 text-sm font-medium bg-[#B8A16B] text-[#0a0a0a] hover:bg-[#d4c4a3] transition-colors rounded disabled:opacity-60"
        >
          {status === "loading" ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
      {message && (
        <p className={`mt-2 text-xs ${status === "success" ? "text-[#B8A16B]" : "text-red-400"}`}>
          {message}
        </p>
      )}
      <p className="mt-1 text-[10px] text-[#6b6b6b]">We respect your inbox. Unsubscribe anytime.</p>
    </div>
  );
}
