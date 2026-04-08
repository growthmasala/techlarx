"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { NumberTicker } from "@/components/ui/number-ticker"
import { PAIN_POINTS, STATS } from "@/lib/constants"

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function ProblemSolution() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="problem-solution"
      ref={sectionRef}
      className="bg-(--color-bg)"
      style={{ paddingTop: "clamp(64px, 8vw, 120px)", paddingBottom: "clamp(64px, 8vw, 120px)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12">
        {/* ── PROBLEM ─────────────────────── */}
        <SectionLabel number="01" name="THE PROBLEM" />

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="font-clash font-bold tracking-[-0.03em] leading-[1.1] text-(--color-dark) max-w-3xl mb-12"
          style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
        >
          Your competitors are online. You&apos;re losing customers right now.
        </motion.h2>

        {/* Pain cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-16 md:mb-20">
          {PAIN_POINTS.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: i * 0.1 }}
              className="bg-(--color-surface) border border-(--color-border-custom) rounded-xl p-6"
              style={{ boxShadow: "var(--shadow-sm)" }}
            >
              <span className="text-2xl mb-3 block">{point.icon}</span>
              <h3 className="font-clash text-[18px] font-bold text-(--color-dark) tracking-[-0.01em] mb-2">
                {point.title}
              </h3>
              <p className="font-satoshi text-[14px] text-(--color-text-secondary) leading-relaxed">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── TRANSITION LINE ─────────────── */}
        <div className="flex flex-col items-center mb-16 md:mb-20">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="w-full max-w-md h-px origin-left mb-6"
            style={{ backgroundColor: "var(--color-accent-gold)" }}
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease, delay: 0.3 }}
            className="font-clash text-[20px] md:text-[24px] font-semibold italic"
            style={{ color: "var(--color-accent-gold)" }}
          >
            There&apos;s a better way.
          </motion.p>
        </div>

        {/* ── SOLUTION ────────────────────── */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="font-clash font-bold tracking-[-0.03em] leading-[1.1] text-(--color-dark) max-w-3xl mb-12 text-center mx-auto"
          style={{ fontSize: "clamp(24px, 3.5vw, 44px)" }}
        >
          We build the complete digital engine your business has been missing.
        </motion.h2>

        {/* Stat counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-clash font-bold tracking-[-0.02em] text-(--color-dark)" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
                {inView ? (
                  <NumberTicker value={stat.value} />
                ) : (
                  "0"
                )}
                <span>{stat.suffix}</span>
              </div>
              <p className="font-satoshi text-[12px] md:text-[13px] font-medium tracking-[0.06em] uppercase text-(--color-text-tertiary) mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
