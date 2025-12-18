import { cn } from "@/lib/utils"

interface PremiumIndicatorProps {
  className?: string
  size?: "sm" | "md"
}

// Simple "P" indicator for premium content
export function PremiumIndicator({ className, size = "sm" }: PremiumIndicatorProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded font-display font-semibold bg-[var(--premium)]/15 text-[var(--premium)]",
        size === "sm" && "h-5 w-5 text-xs",
        size === "md" && "h-6 w-6 text-sm",
        className
      )}
    >
      P
    </span>
  )
}

// Simple text indicator for unlimited subscribers
export function UnlimitedIndicator({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium text-[var(--premium)]",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--premium)]" />
      Unlimited
    </span>
  )
}
