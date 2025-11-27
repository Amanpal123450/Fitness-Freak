"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Zap, Brain, BarChart3 } from "lucide-react"

export default function FeatureDetails() {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Personal Trainer",
      description:
        "Our advanced AI analyzes your fitness level, preferences, and goals to create personalized workout routines.",
      benefits: [
        "Adaptive difficulty based on performance",
        "Progressive overload built-in",
        "Exercise variations for equipment",
      ],
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-Time Form Correction",
      description:
        "Get instant feedback on your form using computer vision technology to prevent injuries and maximize effectiveness.",
      benefits: ["Live pose detection", "Automatic rep counting", "Form tips and corrections"],
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Advanced Analytics",
      description: "Track every aspect of your fitness journey with detailed metrics and visualizations.",
      benefits: ["Strength progression charts", "Calorie burn tracking", "Weekly performance reports"],
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950 to-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Feature{" "}
            <span className="bg-gradient-to-r from-gold to-gold/60 bg-clip-text text-transparent">Deep Dive</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Learn how each feature works to accelerate your fitness goals
          </p>
        </div>

        <div className="space-y-12">
          {features.map((feature, idx) => (
            <Card key={idx} className="bg-gradient-to-br from-gray-900/50 to-gray-950 border-gold/20 overflow-hidden">
              <CardHeader className="pb-0">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <CardTitle className="text-3xl text-white mb-2">{feature.title}</CardTitle>
                    <p className="text-gray-300 text-lg">{feature.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle size={24} className="text-gold flex-shrink-0" />
                      <p className="text-gray-300">{benefit}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
