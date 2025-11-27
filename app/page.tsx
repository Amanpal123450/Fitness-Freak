import Header from "@/components/header"
import Hero from "@/components/hero"
import QuickFeatures from "@/components/quick-features"
import CTASection from "@/components/cta-section"
import HowItWorks from "@/components/how-it-works"
import PricingSection from "@/components/pricing-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <QuickFeatures />
      <HowItWorks />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  )
}
