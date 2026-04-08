"use client"

import { motion } from "framer-motion"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { TESTIMONIALS } from "@/lib/constants"

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-(--color-bg)"
      style={{ paddingTop: "clamp(64px, 8vw, 120px)", paddingBottom: "clamp(64px, 8vw, 120px)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12">
        <SectionLabel number="05" name="TESTIMONIALS" />

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="font-clash font-bold tracking-[-0.03em] leading-[1.1] text-(--color-dark) max-w-xl mb-12 md:mb-16"
          style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
        >
          What our clients say
        </motion.h2>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: i * 0.12 }}
              className="bg-(--color-surface) border border-(--color-border-custom) rounded-2xl p-7 md:p-8"
              style={{ boxShadow: "var(--shadow-sm)" }}
            >
              {/* Avatar + info */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-clash text-[16px] font-bold text-white shrink-0"
                  style={{ backgroundColor: "var(--color-accent-gold)" }}
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-satoshi text-[14px] font-bold text-(--color-dark)">
                    {testimonial.name}
                  </p>
                  <p className="font-satoshi text-[12px] text-(--color-text-tertiary)">
                    {testimonial.business} · {testimonial.location}
                  </p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: testimonial.stars }).map((_, s) => (
                  <span
                    key={s}
                    className="text-[16px]"
                    style={{ color: "var(--color-accent-gold)" }}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="font-satoshi text-[15px] text-(--color-text-secondary) leading-[1.7] italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
