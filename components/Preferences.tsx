"use client";

import { useState } from "react";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { useUserPreferences, TOPICS, type Severity, type Topic } from "@/lib/preferences";
import { sources } from "@/lib/sources";

const SEVERITIES: { value: Severity; label: string; desc: string }[] = [
  { value: "low", label: "Low", desc: "Show all known exploited" },
  { value: "medium", label: "Medium+", desc: "Medium and high impact" },
  { value: "high", label: "High only", desc: "Most critical (ransomware, RCE, etc.)" },
];

export function Preferences() {
  const { preferences, updatePreferences, resetPreferences } = useUserPreferences();

  const [open, setOpen] = useState(false);

  // Local draft state for nice UX (edit without committing until save)
  const [draftTopics, setDraftTopics] = useState<Topic[]>(preferences.topics);
  const [draftSources, setDraftSources] = useState<string[]>(preferences.preferredSources);
  const [draftSeverity, setDraftSeverity] = useState<Severity>(preferences.minSeverity);

  // Sync draft when modal opens with latest saved prefs
  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      setDraftTopics(preferences.topics);
      setDraftSources(preferences.preferredSources.length > 0 ? preferences.preferredSources : sources.map(s => s.id));
      setDraftSeverity(preferences.minSeverity);
    }
    setOpen(isOpen);
  };

  const toggleTopic = (topic: Topic) => {
    setDraftTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const toggleSource = (id: string) => {
    setDraftSources((prev) => {
      if (prev.includes(id)) {
        return prev.filter((s) => s !== id);
      }
      return [...prev, id];
    });
  };

  const selectAllSources = () => setDraftSources(sources.map((s) => s.id));
  const clearSources = () => setDraftSources([]);

  const handleSave = () => {
    updatePreferences({
      topics: draftTopics,
      preferredSources: draftSources,
      minSeverity: draftSeverity,
    });
    setOpen(false);
  };

  const handleReset = () => {
    resetPreferences();
    // After reset, re-sync draft
    setDraftTopics([]);
    setDraftSources(sources.map((s) => s.id));
    setDraftSeverity("medium");
  };

  const isPersonalized = preferences.topics.length > 0 || preferences.preferredSources.length < sources.length;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-2 rounded-2xl border-border bg-card px-3 text-[11px] font-medium tracking-[0.5px] text-foreground hover:bg-muted hover:border-[#2a303a]"
          >
            <Settings className="size-3.5" />
            PREFERENCES
          </Button>
        }
      />

      <DialogContent className="max-w-2xl rounded-3xl border-border bg-card p-0 overflow-hidden">
        <div className="px-8 pt-7 pb-6">
          <DialogHeader>
            <DialogTitle className="text-2xl tracking-[-0.6px]">Preferences</DialogTitle>
            <DialogDescription className="text-muted-foreground mt-1.5">
              Tailor the feed and Critical Exploits to what matters most to you. Changes are saved locally.
            </DialogDescription>
          </DialogHeader>

          {/* Topics Section */}
          <div className="mt-8">
            <div className="text-sm font-semibold tracking-tight mb-3 text-foreground">Topics I care about</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TOPICS.map((topic) => {
                const checked = draftTopics.includes(topic);
                return (
                  <label
                    key={topic}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-3 cursor-pointer transition-all text-sm",
                      checked
                        ? "border-[#166534]/70 dark:border-[#4ade80]/60 bg-[#e6f0e9] dark:bg-[#0f1a14] text-[#14532d] dark:text-[#d1fae5]"
                        : "border-border hover:border-[#2a303a] text-foreground"
                    )}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleTopic(topic)}
                      className="data-[state=checked]:bg-[#4ade80] data-[state=checked]:border-[#4ade80]"
                    />
                    <span>{topic}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Preferred Sources */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm font-semibold tracking-tight text-foreground">Preferred sources</div>
              <div className="flex gap-2 text-[10px]">
                <button onClick={selectAllSources} className="text-[#166534] dark:text-[#4ade80] hover:underline">All</button>
                <button onClick={clearSources} className="text-[#5f6674] hover:underline">None</button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {sources.map((source) => {
                const checked = draftSources.includes(source.id);
                return (
                  <label
                    key={source.id}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 cursor-pointer transition-all text-sm",
                      checked
                        ? "border-[#166534]/70 dark:border-[#4ade80]/60 bg-[#e6f0e9] dark:bg-[#0f1a14] text-[#14532d] dark:text-[#d1fae5]"
                        : "border-border hover:border-[#2a303a] text-foreground"
                    )}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleSource(source.id)}
                      className="data-[state=checked]:bg-[#4ade80] data-[state=checked]:border-[#4ade80]"
                    />
                    <span className="text-[13px]">{source.name}</span>
                  </label>
                );
              })}
            </div>
            <p className="text-[11px] text-[#5f6674] mt-2">Preferred sources receive a boost in the main feed ordering.</p>
          </div>

          {/* Minimum Severity */}
          <div className="mt-8">
            <div className="text-sm font-semibold tracking-tight mb-3 text-foreground">Minimum severity for Critical Exploits</div>
            <div className="flex flex-wrap gap-2">
              {SEVERITIES.map((sev) => (
                <button
                  key={sev.value}
                  onClick={() => setDraftSeverity(sev.value)}
                  className={cn(
                    "rounded-2xl border px-4 py-2 text-sm transition-all text-left",
                    draftSeverity === sev.value
                      ? "border-[#4ade80] bg-[#0f1a14] text-[#d1fae5]"
                      : "border-[#1f232b] hover:border-[#2a303a] text-[#a1a7b3]"
                  )}
                >
                  <div className="font-medium">{sev.label}</div>
                  <div className="text-[11px] opacity-70">{sev.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="border-t border-border bg-muted/60 px-8 py-4 flex flex-row sm:justify-between">
          <Button
            variant="ghost"
            onClick={handleReset}
            className="text-[#5f6674] hover:text-[#c4c9d1] hover:bg-[#15181f]"
          >
            Reset to defaults
          </Button>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setOpen(false)} className="border-border">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-[#166534] dark:bg-[#4ade80] text-white dark:text-[#08090c] hover:bg-[#14532d] dark:hover:bg-[#86efac]"
            >
              Save preferences
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
