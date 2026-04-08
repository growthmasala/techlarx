import { Navbar } from "@/components/layout/Navbar"
import { Hero } from "@/components/sections/Hero"
import { TrustBar } from "@/components/sections/TrustBar"
import { ProblemSolution } from "@/components/sections/ProblemSolution"
import { Services } from "@/components/sections/Services"
import { HowWeWork } from "@/components/sections/HowWeWork"
import { Portfolio } from "@/components/sections/Portfolio"
import { Testimonials } from "@/components/sections/Testimonials"
import { CTASection } from "@/components/sections/CTASection"
import { Footer } from "@/components/layout/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <ProblemSolution />
        <Services />
        <HowWeWork />
        <Portfolio />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
