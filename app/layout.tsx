import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"

const clashDisplay = localFont({
  src: [
    { path: "../public/fonts/ClashDisplay-Variable.woff2", weight: "200 700" },
  ],
  variable: "--font-clash",
  display: "swap",
})

const satoshi = localFont({
  src: [
    { path: "../public/fonts/Satoshi-Variable.woff2", weight: "300 900" },
  ],
  variable: "--font-satoshi",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Techlarx — Grow Through Technology",
  description:
    "AI-powered digital agency. Web Design, SEO, AI Chatbots, Automation, Meta Ads — everything your business needs to dominate online.",
  keywords: [
    "AI agency",
    "web design",
    "SEO",
    "AI chatbots",
    "digital marketing",
    "Meta Ads",
    "Chicago",
    "India",
  ],
  openGraph: {
    title: "Techlarx — Grow Through Technology",
    description:
      "AI-powered digital agency. Web Design, SEO, AI Chatbots, Automation, Meta Ads.",
    url: "https://techlarx.com",
    siteName: "Techlarx",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${clashDisplay.variable} ${satoshi.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-(--color-bg)">
        {children}
      </body>
    </html>
  )
}
