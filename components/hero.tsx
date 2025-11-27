import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, PlayCircle } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] bg-dark flex items-center justify-center overflow-hidden pt-10">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-dark to-dark opacity-40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-block animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/40 backdrop-blur-sm hover:bg-gold/15 transition">
                <Zap size={16} className="text-gold" />
                <span className="text-gold text-sm font-medium">AI-Powered Fitness Revolution</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance">
              Transform Your Body with{" "}
              <span className="bg-gradient-to-r from-gold to-gold/60 bg-clip-text text-transparent">Banana Hai</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-xl leading-relaxed">
              Meet your AI-powered personal fitness coach. Personalized workouts, real-time form correction, nutrition
              plans, and 24/7 motivation to help you achieve extraordinary results faster than ever before.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button className="bg-gradient-to-r from-gold to-gold/80 text-dark hover:shadow-lg hover:shadow-gold/30 transition-all h-14 px-8 text-lg font-semibold flex items-center gap-2 group">
                Get Started Free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
              </Button>
              <Button
                variant="outline"
                className="border-gold/40 text-gold hover:bg-gold/10 hover:border-gold h-14 px-8 text-lg font-semibold bg-transparent flex items-center gap-2"
              >
                <PlayCircle size={20} />
                See It In Action
              </Button>
            </div>

            {/* Stats */}
           {/* <div className="grid grid-cols-3 gap-4 pt-12 max-w-lg mx-auto justify-center">

              <div className="p-4 rounded-lg bg-gold/5 border border-gold/20 hover:border-gold/40 transition text-center">
                <p className="text-2xl font-bold text-gold">50K+</p>
                <p className="text-gray-400 text-sm">Users Transformed</p>
              </div>
              <div className="p-4 rounded-lg bg-gold/5 border border-gold/20 hover:border-gold/40 transition text-center">
                <p className="text-2xl font-bold text-gold">4.9★</p>
                <p className="text-gray-400 text-sm">Rating (10K+)</p>
              </div>
              <div className="p-4 rounded-lg bg-gold/5 border border-gold/20 hover:border-gold/40 transition text-center">
                <p className="text-2xl font-bold text-gold">100%</p>
                <p className="text-gray-400 text-sm">Results Driven</p>
              </div>
            </div> */}
          </div>

          {/* Right - Hero Image */}
          <div className="hidden lg:flex justify-center relative">
            <div className="relative w-full max-w-md">
              <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-gold/40">
                <img
                  src="/fitness-app-interface-mobile-phone-showing-workout.jpg"
                  alt="Banana Hai App Interface"
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-dark/60 via-transparent to-transparent pointer-events-none"></div>
              </div>
              {/* Floating card decoration */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-gold/20 to-gold/10 border border-gold/30 rounded-xl p-4 backdrop-blur-sm shadow-xl w-56">
                <p className="text-gold text-sm font-semibold mb-2">AI Coach Features</p>
                <ul className="text-gray-300 text-xs space-y-1">
                  <li>✓ Live Form Correction</li>
                  <li>✓ Personalized Plans</li>
                  <li>✓ Real-time Motivation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
