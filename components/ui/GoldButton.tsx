"use client"

import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface GoldButtonProps {
  children: React.ReactNode
  href?: string
  className?: string
  onClick?: () => void
  showArrow?: boolean
}

export function GoldButton({
  children,
  href,
  className,
  onClick,
  showArrow = true,
}: GoldButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center gap-2 font-satoshi text-[15px] font-semibold",
    "py-3.5 px-7 rounded-lg",
    "transition-all duration-200 ease-out",
    "hover:-translate-y-0.5",
    "group",
    className
  )

  const style = {
    backgroundColor: "var(--color-accent-gold)",
    color: "var(--color-dark)",
  }

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={15}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={baseClasses} style={style}>
        {content}
      </a>
    )
  }

  return (
    <button className={baseClasses} style={style} onClick={onClick}>
      {content}
    </button>
  )
}
