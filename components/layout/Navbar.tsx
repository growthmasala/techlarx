"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/ui/Logo"
import { NAV_LINKS } from "@/lib/constants"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "py-3 xl:py-3.5 shadow-sm"
            : "py-5 xl:py-5"
        )}
        style={
          scrolled
            ? {
                background: "rgba(245, 237, 232, 0.92)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                borderBottom: "1px solid var(--color-border-custom)",
              }
            : { background: "transparent" }
        }
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12 flex items-center justify-between">
          {/* Left — Logo */}
          <Logo showTagline={!scrolled} />

          {/* Centre — Nav Links (desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-satoshi text-[15px] font-semibold transition-colors duration-200 relative group"
                style={{ color: "var(--color-dark)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-accent-gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-dark)")
                }
              >
                {link.label}
                {/* Hover underline */}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-200"
                  style={{ backgroundColor: "var(--color-accent-gold)" }}
                />
              </a>
            ))}
          </div>

          {/* Right — CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Book a Call — desktop */}
            <a
              href="#contact"
              className={cn(
                "hidden lg:inline-flex items-center font-satoshi text-[14px] font-semibold",
                "px-5 py-2.5 rounded-lg transition-all duration-200",
                "border border-transparent",
                "hover:bg-transparent"
              )}
              style={{
                backgroundColor: "var(--color-dark)",
                color: "white",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "transparent"
                e.currentTarget.style.color = "var(--color-dark)"
                e.currentTarget.style.borderColor = "var(--color-dark)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--color-dark)"
                e.currentTarget.style.color = "white"
                e.currentTarget.style.borderColor = "transparent"
              }}
            >
              Book a Call
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-200"
              style={{ color: "var(--color-dark)" }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu Overlay ─────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0"
              style={{ background: "rgba(44, 24, 16, 0.4)" }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 h-full w-[280px] flex flex-col pt-24 px-8 pb-8"
              style={{ background: "var(--color-bg)" }}
            >
              {/* Nav links */}
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.06,
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="font-satoshi text-[18px] font-medium py-3 border-b transition-colors duration-200"
                    style={{
                      color: "var(--color-dark)",
                      borderColor: "var(--color-border-custom)",
                    }}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              {/* Mobile CTA */}
              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-8 inline-flex items-center justify-center font-satoshi text-[15px] font-semibold text-white py-3.5 px-7 rounded-lg transition-all duration-200"
                style={{ backgroundColor: "var(--color-dark)" }}
              >
                Book a Call
              </motion.a>

              {/* Bottom tagline */}
              <div className="mt-auto">
                <p
                  className="font-satoshi text-[11px] font-medium tracking-[0.08em] uppercase"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  Grow Through Technology
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
