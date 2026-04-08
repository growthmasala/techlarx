import { cn } from "@/lib/utils"

interface StatusPillProps {
  label: string
  status: string
  dotColor: string
  className?: string
}

export function StatusPill({
  label,
  status,
  dotColor,
  className,
}: StatusPillProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 bg-(--color-surface) border border-(--color-border-custom) rounded-full px-3 py-1.5",
        className
      )}
      style={{ boxShadow: "var(--shadow-sm)" }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{
          backgroundColor: dotColor,
          animation: "pulse-dot 2s ease-in-out infinite",
        }}
      />
      <span className="font-satoshi text-[11px] font-medium text-(--color-dark) whitespace-nowrap">
        {label} — {status}
      </span>
    </div>
  )
}
