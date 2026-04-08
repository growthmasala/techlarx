interface SectionLabelProps {
  number: string
  name: string
  className?: string
}

export function SectionLabel({ number, name, className }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${className ?? ""}`}>
      <span
        className="font-satoshi text-[13px] font-bold tracking-[0.05em]"
        style={{ color: "var(--color-accent-gold)" }}
      >
        {number}
      </span>
      <span className="w-6 h-px bg-(--color-border-custom)" />
      <span className="font-satoshi text-[10px] font-semibold tracking-[0.12em] uppercase text-(--color-text-tertiary)">
        {name}
      </span>
    </div>
  )
}
