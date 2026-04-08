"use client"

import { motion } from "framer-motion"
import { ArrowRight, MapPin } from "lucide-react"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { PROJECTS } from "@/lib/constants"

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="bg-(--color-surface)"
      style={{ paddingTop: "clamp(64px, 8vw, 120px)", paddingBottom: "clamp(64px, 8vw, 120px)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12">
        <SectionLabel number="04" name="WORK" />

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="font-clash font-bold tracking-[-0.03em] leading-[1.1] text-(--color-dark) max-w-xl mb-12 md:mb-16"
          style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
        >
          Our latest results
        </motion.h2>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.client}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: i * 0.1 }}
              className="group border border-(--color-border-custom) rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-(--color-surface)"
            >
              {/* Placeholder image area */}
              <div
                className="w-full h-48 md:h-52 flex items-center justify-center"
                style={{ backgroundColor: "var(--color-bg-warm)" }}
              >
                <span className="font-satoshi text-[13px] text-(--color-text-tertiary) tracking-[0.05em] uppercase">
                  Screenshot coming soon
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Industry tag */}
                <span
                  className="font-satoshi text-[10px] font-semibold tracking-[0.06em] uppercase rounded-full px-2.5 py-1 mb-3 inline-block"
                  style={{
                    backgroundColor: "var(--color-accent-gold-light)",
                    color: "var(--color-accent-gold)",
                  }}
                >
                  {project.industry}
                </span>

                <h3 className="font-clash text-[18px] font-bold text-(--color-dark) tracking-[-0.01em] mb-1">
                  {project.client}
                </h3>

                <div className="flex items-center gap-1 mb-3">
                  <MapPin size={12} className="text-(--color-text-tertiary)" />
                  <span className="font-satoshi text-[12px] text-(--color-text-tertiary)">
                    {project.location}
                  </span>
                </div>

                {/* Services tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.services.map((s) => (
                    <span
                      key={s}
                      className="font-satoshi text-[11px] font-medium text-(--color-text-secondary) border border-(--color-border-custom) rounded-full px-2.5 py-0.5"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Result */}
                <p className="font-satoshi text-[14px] font-semibold text-(--color-dark) mb-4">
                  {project.result}
                </p>

                {/* Link */}
                <a
                  href={project.liveUrl}
                  className="inline-flex items-center gap-1.5 font-satoshi text-[13px] font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: "var(--color-accent-gold)" }}
                >
                  View project
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
