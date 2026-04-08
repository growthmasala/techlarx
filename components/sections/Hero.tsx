"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { InteractiveGlobe } from "@/components/ui/interactive-globe"
import { Marquee } from "@/components/ui/marquee"
import { StatCard } from "@/components/ui/StatCard"
import { StatusPill } from "@/components/ui/StatusPill"
import { GLOBE_MARKERS, GLOBE_CONNECTIONS, TRUST_BAR_ITEMS } from "@/lib/constants"

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
}

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-(--color-bg) pt-24 md:pt-28 pb-20 overflow-hidden"
    >
      {/* Background gold wash — subtle radial gradient top-left */}
      <div
        className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(200,169,110,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-8">
          {/* ── LEFT COLUMN (60%) ─────────────────────── */}
          <div className="w-full lg:w-[60%] flex flex-col pt-4 lg:pt-8">
            {/* Gold pill badge */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, ease, delay: 0 }}
              className="mb-8"
            >
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-satoshi text-[11px] font-semibold tracking-[0.10em] uppercase"
                style={{
                  border: "1px solid var(--color-accent-gold-border)",
                  background: "var(--color-accent-gold-dim)",
                  color: "var(--color-accent-gold)",
                }}
              >
                ✦ AI-Powered Digital Agency
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.65, ease, delay: 0.08 }}
              className="font-clash font-bold tracking-[-0.03em] leading-[1.05] mb-6"
              style={{ fontSize: "clamp(42px, 5.5vw, 76px)" }}
            >
              <span className="text-(--color-dark)">
                We Grow
                <br />
                Your Business
                <br />
                Through
                <br />
              </span>
              <span style={{ color: "var(--color-accent-gold)" }}>
                Technology.
              </span>
            </motion.h1>

            {/* Sub-text */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, ease, delay: 0.16 }}
              className="mb-8"
            >
              <p className="font-satoshi text-[18px] text-(--color-text-secondary)">
                Websites · SEO · AI Chatbots · Automation · Meta Ads
              </p>
              <p className="font-satoshi text-[16px] text-(--color-text-tertiary) mt-1.5">
                Everything your business needs to dominate online — globally.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, ease, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              {/* Primary — Gold */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-satoshi text-[15px] font-semibold py-3.5 px-7 rounded-lg transition-all duration-200 hover:-translate-y-0.5 group"
                style={{
                  backgroundColor: "var(--color-accent-gold)",
                  color: "var(--color-dark)",
                }}
              >
                Start Growing
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              {/* Ghost — See Our Work */}
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 font-satoshi text-[15px] font-semibold py-3.5 px-7 rounded-lg border transition-all duration-200"
                style={{
                  borderColor: "var(--color-border-custom)",
                  color: "var(--color-dark)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-dark)"
                  e.currentTarget.style.color = "white"
                  e.currentTarget.style.borderColor = "var(--color-dark)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent"
                  e.currentTarget.style.color = "var(--color-dark)"
                  e.currentTarget.style.borderColor = "var(--color-border-custom)"
                }}
              >
                See Our Work
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, ease, delay: 0.32 }}
              className="flex items-center gap-3"
            >
              {/* Avatar stack */}
              <div className="flex -space-x-2">
                {["H", "R", "S"].map((initial, i) => {
                  const colors = [
                    "var(--color-accent-gold)",
                    "var(--color-accent-gold-hover)",
                    "var(--color-dark)",
                  ]
                  return (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full flex items-center justify-center font-satoshi text-[11px] font-bold text-white border-2"
                      style={{
                        backgroundColor: colors[i],
                        borderColor: "var(--color-bg)",
                      }}
                    >
                      {initial}
                    </div>
                  )
                })}
              </div>

              {/* Stars + text */}
              <div className="flex flex-col gap-0.5">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span
                      key={s}
                      className="text-[14px]"
                      style={{ color: "var(--color-accent-gold)" }}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="font-satoshi text-[12px] text-(--color-text-tertiary)">
                  Trusted by 50+ businesses globally
                </span>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN (40%) — Globe ────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="relative hidden md:flex w-full lg:w-[40%] items-center justify-center min-h-[380px] lg:min-h-[560px]"
          >
            {/* Globe with float animation */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <InteractiveGlobe
                size={560}
                markers={GLOBE_MARKERS}
                connections={GLOBE_CONNECTIONS}
                className="max-lg:w-[320px] max-lg:h-[320px]"
              />
            </motion.div>

            {/* Floating Stat Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease, delay: 0.9 }}
              className="absolute top-10 -left-10 hidden lg:block"
            >
              <StatCard value="50+" label="Businesses Grown" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease, delay: 1.1 }}
              className="absolute top-1/2 -translate-y-1/2 -right-8 hidden lg:block"
            >
              <StatCard value="340%" label="Avg Traffic Growth" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease, delay: 1.3 }}
              className="absolute bottom-20 -left-10 hidden lg:block"
            >
              <StatCard value="98%" label="Client Retention" />
            </motion.div>

            {/* Status Pills */}
            <div className="absolute bottom-28 -right-5 hidden lg:flex flex-col gap-2">
              {[
                {
                  label: "AI Chatbot",
                  status: "Active",
                  color: "#16A34A",
                  delay: 1.5,
                },
                {
                  label: "SEO",
                  status: "Ranked #1",
                  color: "var(--color-accent-gold)",
                  delay: 1.65,
                },
                {
                  label: "Meta Ads",
                  status: "Live",
                  color: "#2563EB",
                  delay: 1.8,
                },
              ].map((pill) => (
                <motion.div
                  key={pill.label}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease, delay: pill.delay }}
                >
                  <StatusPill
                    label={pill.label}
                    status={pill.status}
                    dotColor={pill.color}
                  />
                </motion.div>
              ))}
            </div>

            {/* Drag hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 2, duration: 0.6 }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 font-satoshi text-[10px] tracking-[0.05em]"
              style={{ color: "var(--color-accent-gold)" }}
            >
              Drag to rotate
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Trust Bar — pinned at bottom of hero viewport */}
      <div
        className="absolute bottom-0 left-0 right-0 py-4 overflow-hidden"
        style={{ backgroundColor: "var(--color-dark)" }}
      >
        <Marquee pauseOnHover className="[--duration:35s] [--gap:2rem]">
          {TRUST_BAR_ITEMS.map((item) => (
            <div key={item} className="flex items-center gap-8">
              <span className="font-satoshi text-[13px] font-medium tracking-[0.02em] text-white/50 whitespace-nowrap">
                {item}
              </span>
              <span
                className="text-[10px]"
                style={{ color: "var(--color-accent-gold)", opacity: 0.5 }}
              >
                ✦
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
