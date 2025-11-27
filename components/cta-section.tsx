import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-r from-dark via-dark/95 to-dark border-t border-gold/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/30 p-12 md:p-16 text-center">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight text-balance">
              Ready to Transform Your Fitness Journey?
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Join thousands of users who have already achieved their fitness goals with Banana Hai's AI-powered
              coaching. Start your free 7-day trial today, no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button className="bg-gradient-to-r from-gold to-gold/80 text-dark hover:shadow-lg hover:shadow-gold/30 transition-all h-14 px-8 text-lg font-semibold flex items-center gap-2 group">
                Start Free Trial
                <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
              </Button>
              <Button
                variant="outline"
                className="border-gold/40 text-gold hover:bg-gold/10 h-14 px-8 text-lg font-semibold bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
