import { cn } from "@/lib/utils";

interface AdPlaceholderProps {
  className?: string;
  size?: "sidebar" | "inline";
}

export function AdPlaceholder({ className, size = "inline" }: AdPlaceholderProps) {
  const isSidebar = size === "sidebar";

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-muted/40 p-5 text-center",
        "flex flex-col items-center justify-center",
        isSidebar ? "min-h-[260px] w-full" : "min-h-[92px] w-full my-1",
        className
      )}
      aria-label="Advertisement placeholder"
    >
      <div className="mb-1 text-[9.5px] font-mono uppercase tracking-[2.5px] text-muted-foreground">
        ADVERTISEMENT
      </div>
      <div className="text-[11px] text-muted-foreground">
        {isSidebar ? "Sidebar • 300×250" : "Inline placement • Google AdSense ready"}
      </div>
      <div className="mt-2 text-[9.5px] text-muted-foreground/70">
        Replace with real AdSense unit
      </div>
    </div>
  );
}
