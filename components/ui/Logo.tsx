import Image from "next/image"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  showTagline?: boolean
  variant?: "light" | "dark"
}

export function Logo({
  className,
  showTagline = true,
  variant = "dark",
}: LogoProps) {
  const textColor =
    variant === "dark" ? "var(--color-dark)" : "rgba(255,255,255,0.9)"

  return (
    <a href="#" className={cn("flex items-center gap-2.5 group", className)}>
      {/* Logo Icon */}
      <div className="relative w-11 h-11 shrink-0 transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/images/logo.png"
          alt="Techlarx logo"
          width={44}
          height={44}
          className="object-contain drop-shadow-sm"
          priority
          unoptimized
        />
      </div>

      {/* Wordmark + Tagline */}
      <div className="flex flex-col">
        <span className="font-clash text-[20px] font-bold tracking-[-0.03em] leading-none">
          <span style={{ color: textColor }}>TECHLAR</span>
          <span style={{ color: "var(--color-accent-gold)" }}>X</span>
        </span>
        {showTagline && (
          <span
            className="hidden sm:block font-satoshi text-[8px] font-normal tracking-[0.15em] uppercase mt-0.5"
            style={{
              color:
                variant === "dark"
                  ? "var(--color-text-tertiary)"
                  : "rgba(255,255,255,0.4)",
            }}
          >
            GROW THROUGH TECHNOLOGY
          </span>
        )}
      </div>
    </a>
  )
}
