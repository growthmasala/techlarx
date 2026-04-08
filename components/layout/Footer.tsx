import Image from "next/image"
import { FOOTER_LINKS, CONTACT, SOCIAL_LINKS, SITE } from "@/lib/constants"

export function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--color-darker)" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 xl:px-12 pt-16 md:pt-20 pb-8">
        {/* 4-column grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-14">
          {/* Col 1 — Logo + tagline + social */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-9 h-9 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Techlarx"
                  width={36}
                  height={36}
                  className="object-contain brightness-150"
                  unoptimized
                />
              </div>
              <span className="font-clash text-[18px] font-bold tracking-[-0.03em] leading-none">
                <span className="text-white/90">TECHLAR</span>
                <span style={{ color: "var(--color-accent-gold)" }}>X</span>
              </span>
            </div>

            <p className="font-satoshi text-[13px] text-white/40 leading-relaxed mb-5 max-w-[220px]">
              {SITE.tagline}. AI-powered digital agency growing businesses globally.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white/80 transition-colors duration-200 border border-white/10 hover:border-white/20"
                >
                  <span className="text-[13px] font-satoshi font-medium">
                    {link.label.charAt(0)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h4
              className="font-satoshi text-[10px] font-semibold tracking-[0.1em] uppercase mb-5"
              style={{ color: "var(--color-accent-gold)" }}
            >
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-satoshi text-[13px] text-white/40 hover:text-white/80 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div>
            <h4
              className="font-satoshi text-[10px] font-semibold tracking-[0.1em] uppercase mb-5"
              style={{ color: "var(--color-accent-gold)" }}
            >
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-satoshi text-[13px] text-white/40 hover:text-white/80 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4
              className="font-satoshi text-[10px] font-semibold tracking-[0.1em] uppercase mb-5"
              style={{ color: "var(--color-accent-gold)" }}
            >
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-satoshi text-[13px] text-white/40 hover:text-white/80 transition-colors duration-200"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsapp}
                  className="font-satoshi text-[13px] text-white/40 hover:text-white/80 transition-colors duration-200"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <span className="font-satoshi text-[13px] text-white/40 leading-relaxed">
                  Chicago, IL
                  <br />
                  Mahabubnagar, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-satoshi text-[12px] text-white/30">
            &copy; {new Date().getFullYear()} Techlarx. All rights reserved.
          </p>
          <p
            className="font-mono text-[11px] opacity-50"
            style={{ color: "var(--color-accent-gold)" }}
          >
            techlarx.com
          </p>
        </div>
      </div>
    </footer>
  )
}
