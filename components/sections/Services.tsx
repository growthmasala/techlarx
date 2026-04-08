"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { SERVICES } from "@/lib/constants"

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function Services() {
  return (
    <section
      id="services"
      className="bg-(--color-surface)"
      style={{ paddingTop: "clamp(64px, 8vw, 120px)", paddingBottom: "clamp(64px, 8vw, 120px)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12">
        <SectionLabel number="02" name="SERVICES" />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease }}
            className="font-clash font-bold tracking-[-0.03em] leading-[1.1] text-(--color-dark) max-w-xl"
            style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
          >
            What do we offer?
          </motion.h2>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease, delay: 0.2 }}
            className="inline-flex items-center gap-2 font-satoshi text-[15px] font-semibold py-3.5 px-7 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            style={{
              backgroundColor: "var(--color-accent-gold)",
              color: "var(--color-dark)",
            }}
          >
            Get a Quote
            <ArrowRight size={15} />
          </motion.a>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: i * 0.08 }}
              className="group bg-(--color-surface) border border-(--color-border-custom) rounded-2xl p-7 transition-all duration-300 hover:-translate-y-0.5 cursor-default"
              style={{
                boxShadow: "var(--shadow-sm)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent-gold)"
                e.currentTarget.style.boxShadow = "var(--shadow-gold)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border-custom)"
                e.currentTarget.style.boxShadow = "var(--shadow-sm)"
              }}
            >
              {/* Icon */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-[22px] mb-4"
                style={{ backgroundColor: "var(--color-accent-gold-light)" }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-clash text-[18px] font-bold text-(--color-dark) tracking-[-0.01em] mb-2.5">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-satoshi text-[14px] text-(--color-text-secondary) leading-[1.7] mb-4">
                {service.desc}
              </p>

              {/* Bottom row: badge + arrow */}
              <div className="flex items-center justify-between">
                <span
                  className="font-satoshi text-[10px] font-semibold tracking-[0.04em] uppercase rounded-full px-2.5 py-1"
                  style={{
                    backgroundColor: "var(--color-accent-gold-light)",
                    color: "var(--color-accent-gold)",
                  }}
                >
                  {service.highlight}
                </span>
                <ArrowRight
                  size={16}
                  className="opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5"
                  style={{ color: "var(--color-accent-gold)" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
