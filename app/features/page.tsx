import Header from "@/components/header"
import Features from "@/components/features"
import FeatureDetails from "@/components/feature-details"
import Footer from "@/components/footer"

export default function FeaturesPage() {
  return (
    <main>
      <Header />
      <div className="pt-20 pb-20">
        <Features />
        <FeatureDetails />
      </div>
      <Footer />
    </main>
  )
}
