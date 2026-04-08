import { cn } from "@/lib/utils"

interface StatCardProps {
  value: string
  label: string
  className?: string
}

export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-(--color-surface) border border-(--color-border-custom) rounded-xl px-4 py-3 min-w-[130px]",
        className
      )}
      style={{ boxShadow: "var(--shadow-float)" }}
    >
      <div className="font-clash text-[22px] font-bold tracking-[-0.02em] leading-none text-(--color-dark)">
        {value}
      </div>
      <div className="font-satoshi text-[10px] font-medium tracking-[0.06em] uppercase text-(--color-text-tertiary) mt-1">
        {label}
      </div>
    </div>
  )
}
