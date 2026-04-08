"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Send } from "lucide-react"
import { CONTACT } from "@/lib/constants"

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function CTASection() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{
        backgroundColor: "var(--color-dark)",
        paddingTop: "clamp(64px, 8vw, 120px)",
        paddingBottom: "clamp(64px, 8vw, 120px)",
      }}
    >
      {/* Subtle gold radial glow */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* ── LEFT: Text + CTA ──────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease }}
            className="flex-1 lg:max-w-[50%]"
          >
            <p
              className="font-satoshi text-[10px] font-semibold tracking-[0.12em] uppercase mb-6"
              style={{ color: "var(--color-accent-gold)" }}
            >
              LET&apos;S BUILD SOMETHING
            </p>

            <h2
              className="font-clash font-bold tracking-[-0.03em] leading-[1.1] text-white mb-6"
              style={{ fontSize: "clamp(30px, 4vw, 52px)" }}
            >
              Ready to grow your business through technology?
            </h2>

            <p className="font-satoshi text-[16px] md:text-[18px] text-white/45 mb-8 max-w-lg leading-relaxed">
              Book a free 30-minute strategy call. We&apos;ll audit your digital
              presence and show you exactly what&apos;s possible.
            </p>

            {/* CTA Button */}
            <a
              href={CONTACT.calendly}
              className="inline-flex items-center gap-2 font-satoshi text-[15px] font-bold py-3.5 px-8 rounded-lg transition-all duration-200 hover:-translate-y-0.5 mb-8"
              style={{
                backgroundColor: "var(--color-accent-gold)",
                color: "var(--color-dark)",
              }}
            >
              Book a Free Call
              <ArrowRight size={15} />
            </a>

            {/* Trust line */}
            <p className="font-satoshi text-[12px] text-white/30 tracking-[0.05em]">
              ✓ Free audit included &nbsp;&nbsp; ✓ No long-term contracts
              &nbsp;&nbsp; ✓ Results in 30 days
            </p>
          </motion.div>

          {/* ── RIGHT: Contact Form ───────────── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease, delay: 0.15 }}
            className="flex-1"
          >
            <div
              className="rounded-2xl p-7 md:p-8"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <h3 className="font-clash text-[20px] font-bold text-white tracking-[-0.02em] mb-1">
                Send us a message
              </h3>
              <p className="font-satoshi text-[13px] text-white/35 mb-6">
                We&apos;ll get back to you within 24 hours.
              </p>

              {submitted ? (
                <div className="py-12 text-center">
                  <span className="text-3xl mb-3 block">✓</span>
                  <p className="font-clash text-[18px] font-bold text-white mb-2">
                    Message sent!
                  </p>
                  <p className="font-satoshi text-[14px] text-white/45">
                    We&apos;ll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                  className="flex flex-col gap-4"
                >
                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      required
                      className="w-full rounded-lg py-3 px-4 font-satoshi text-[14px] text-white placeholder:text-white/25 outline-none transition-all duration-200 focus:ring-1"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.06)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor =
                          "rgba(200, 169, 110, 0.4)"
                        e.currentTarget.style.boxShadow =
                          "0 0 0 2px rgba(200, 169, 110, 0.1)"
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor =
                          "rgba(255, 255, 255, 0.1)"
                        e.currentTarget.style.boxShadow = "none"
                      }}
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email address"
                      required
                      className="w-full rounded-lg py-3 px-4 font-satoshi text-[14px] text-white placeholder:text-white/25 outline-none transition-all duration-200 focus:ring-1"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.06)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor =
                          "rgba(200, 169, 110, 0.4)"
                        e.currentTarget.style.boxShadow =
                          "0 0 0 2px rgba(200, 169, 110, 0.1)"
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor =
                          "rgba(255, 255, 255, 0.1)"
                        e.currentTarget.style.boxShadow = "none"
                      }}
                    />
                  </div>

                  {/* Phone */}
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number (optional)"
                    className="w-full rounded-lg py-3 px-4 font-satoshi text-[14px] text-white placeholder:text-white/25 outline-none transition-all duration-200"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor =
                        "rgba(200, 169, 110, 0.4)"
                      e.currentTarget.style.boxShadow =
                        "0 0 0 2px rgba(200, 169, 110, 0.1)"
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor =
                        "rgba(255, 255, 255, 0.1)"
                      e.currentTarget.style.boxShadow = "none"
                    }}
                  />

                  {/* Message */}
                  <textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    required
                    rows={4}
                    className="w-full rounded-lg py-3 px-4 font-satoshi text-[14px] text-white placeholder:text-white/25 outline-none transition-all duration-200 resize-none"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor =
                        "rgba(200, 169, 110, 0.4)"
                      e.currentTarget.style.boxShadow =
                        "0 0 0 2px rgba(200, 169, 110, 0.1)"
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor =
                        "rgba(255, 255, 255, 0.1)"
                      e.currentTarget.style.boxShadow = "none"
                    }}
                  />

                  {/* Submit */}
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 font-satoshi text-[15px] font-bold py-3.5 px-7 rounded-lg transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
                    style={{
                      backgroundColor: "var(--color-accent-gold)",
                      color: "var(--color-dark)",
                    }}
                  >
                    Send Message
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
