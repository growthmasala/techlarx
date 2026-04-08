"use client"

import { cn } from "@/lib/utils"

interface GhostButtonProps {
  children: React.ReactNode
  href?: string
  className?: string
  onClick?: () => void
}

export function GhostButton({
  children,
  href,
  className,
  onClick,
}: GhostButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center gap-2 font-satoshi text-[15px] font-semibold",
    "py-3.5 px-7 rounded-lg",
    "border border-(--color-border-custom) text-(--color-dark)",
    "transition-all duration-200 ease-out",
    "hover:bg-(--color-dark) hover:text-white hover:border-(--color-dark)",
    className
  )

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {children}
      </a>
    )
  }

  return (
    <button className={baseClasses} onClick={onClick}>
      {children}
    </button>
  )
}
