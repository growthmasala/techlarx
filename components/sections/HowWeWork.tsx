"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { PROCESS_STEPS } from "@/lib/constants"

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const STEP_ICONS = ["🔍", "🗺️", "⚡", "🚀", "📈"]

export function HowWeWork() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(-1)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (!sectionRef.current || !progressRef.current) return

    // Animate progress bar width on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        end: "bottom 40%",
        scrub: 0.8,
        onUpdate: (self) => {
          // Calculate which step is active based on scroll progress
          const step = Math.floor(self.progress * PROCESS_STEPS.length)
          setActiveStep(Math.min(step, PROCESS_STEPS.length - 1))
        },
      },
    })

    tl.fromTo(
      progressRef.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none" }
    )

    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      className="bg-(--color-bg-warm) relative overflow-hidden"
      style={{
        paddingTop: "clamp(64px, 8vw, 120px)",
        paddingBottom: "clamp(80px, 10vw, 140px)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16 md:mb-20">
          <div>
            <SectionLabel number="03" name="PROCESS" />
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease }}
              className="font-clash font-bold tracking-[-0.03em] leading-[1.1] text-(--color-dark)"
              style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
            >
              How we work
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease, delay: 0.15 }}
            className="font-satoshi text-[15px] text-(--color-text-secondary) max-w-sm leading-relaxed"
          >
            Five simple steps from first call to measurable growth. No fluff, no
            jargon — just results.
          </motion.p>
        </div>

        {/* ── DESKTOP TIMELINE ────────────────────── */}
        <div className="hidden lg:block">
          {/* Progress track */}
          <div className="relative h-px mb-16">
            {/* Background track */}
            <div
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: "rgba(44, 24, 16, 0.1)" }}
            />
            {/* Animated gold fill */}
            <div
              ref={progressRef}
              className="absolute inset-y-0 left-0 right-0 origin-left rounded-full"
              style={{
                backgroundColor: "var(--color-accent-gold)",
                height: "2px",
                top: "-0.5px",
              }}
            />
            {/* Node dots */}
            {PROCESS_STEPS.map((_, i) => {
              const leftPercent = (i / (PROCESS_STEPS.length - 1)) * 100
              const isActive = i <= activeStep
              return (
                <div
                  key={i}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-500"
                  style={{ left: `${leftPercent}%` }}
                >
                  {/* Outer ring — pulses when active */}
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500"
                    style={{
                      backgroundColor: isActive
                        ? "var(--color-accent-gold)"
                        : "var(--color-bg-warm)",
                      border: isActive
                        ? "none"
                        : "2px solid rgba(44, 24, 16, 0.15)",
                      boxShadow: isActive
                        ? "0 0 0 6px rgba(200, 169, 110, 0.15)"
                        : "none",
                    }}
                  >
                    {isActive && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Step cards — horizontal grid */}
          <div className="grid grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step, i) => {
              const isActive = i <= activeStep
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, ease, delay: i * 0.1 }}
                  className="group relative rounded-2xl p-6 transition-all duration-500 cursor-default"
                  style={{
                    backgroundColor: isActive
                      ? "var(--color-surface)"
                      : "transparent",
                    border: isActive
                      ? "1px solid var(--color-accent-gold)"
                      : "1px solid transparent",
                    boxShadow: isActive ? "var(--shadow-gold)" : "none",
                    transform: isActive ? "translateY(-4px)" : "none",
                  }}
                >
                  {/* Large step number */}
                  <span
                    className="font-clash font-bold leading-none block mb-3 transition-all duration-500"
                    style={{
                      fontSize: "clamp(36px, 3vw, 48px)",
                      color: isActive
                        ? "var(--color-accent-gold)"
                        : "rgba(44, 24, 16, 0.08)",
                    }}
                  >
                    {step.num}
                  </span>

                  {/* Icon */}
                  <span className="text-xl block mb-3">{STEP_ICONS[i]}</span>

                  {/* Title */}
                  <h3
                    className="font-clash text-[17px] font-bold tracking-[-0.01em] mb-2 transition-colors duration-500"
                    style={{
                      color: isActive
                        ? "var(--color-dark)"
                        : "var(--color-text-secondary)",
                    }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="font-satoshi text-[13px] leading-relaxed transition-colors duration-500"
                    style={{
                      color: isActive
                        ? "var(--color-text-secondary)"
                        : "var(--color-text-tertiary)",
                    }}
                  >
                    {step.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* ── MOBILE TIMELINE ─────────────────────── */}
        <div className="lg:hidden space-y-6">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease, delay: i * 0.08 }}
              className="flex gap-5"
            >
              {/* Left: number + line */}
              <div className="flex flex-col items-center shrink-0">
                {/* Number circle */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-clash text-[16px] font-bold mb-2"
                  style={{
                    backgroundColor: "var(--color-accent-gold)",
                    color: "white",
                  }}
                >
                  {step.num}
                </div>
                {/* Connecting line */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div
                    className="flex-1 w-px"
                    style={{ backgroundColor: "rgba(200, 169, 110, 0.3)" }}
                  />
                )}
              </div>

              {/* Right: content */}
              <div className="pb-8">
                <span className="text-lg mb-1 block">{STEP_ICONS[i]}</span>
                <h3 className="font-clash text-[17px] font-bold text-(--color-dark) tracking-[-0.01em] mb-1.5">
                  {step.title}
                </h3>
                <p className="font-satoshi text-[14px] text-(--color-text-secondary) leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
