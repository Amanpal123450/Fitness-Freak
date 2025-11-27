import { Zap, Target, Heart, BarChart3 } from "lucide-react"

export default function QuickFeatures() {
  const features = [
    {
      icon: Zap,
      title: "AI-Powered Coaching",
      description: "Personal trainer in your pocket available 24/7",
    },
    {
      icon: Target,
      title: "Personalized Plans",
      description: "Customized workouts based on your goals and fitness level",
    },
    {
      icon: Heart,
      title: "Form Correction",
      description: "Real-time feedback to prevent injuries and maximize gains",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description: "Visualize your transformation with detailed analytics",
    },
  ]

  return (
    <section className="py-18 bg-dark border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="p-8 rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20 hover:border-gold/40 hover:from-gold/15 hover:to-gold/10 transition-all duration-300 group text-center"
              >
                <div className="flex justify-center mb-4">
                  <Icon className="w-8 h-8 text-gold group-hover:scale-110 transition" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
