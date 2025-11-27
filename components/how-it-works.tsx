"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Smartphone, Trophy, Users } from "lucide-react"

export default function HowItWorks() {
  const steps = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Download & Setup",
      description: "Get the app and complete your fitness assessment in just 5 minutes.",
      number: "01",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Get Your AI Coach",
      description: "Receive a personalized workout plan tailored to your goals and experience level.",
      number: "02",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Start Training",
      description: "Follow AI-guided workouts with real-time form correction and motivation.",
      number: "03",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Join Community",
      description: "Connect with thousands of fitness enthusiasts and track your progress together.",
      number: "04",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-dark to-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold/8 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-balance">
            How <span className="bg-gradient-to-r from-gold to-gold/60 bg-clip-text text-red-600">Fitness Freak</span>{" "}
            Works
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Get started in 4 simple steps and begin your transformation journey today
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <Card
              key={idx}
              className="bg-gradient-to-br from-gray-900/50 to-gray-950 border-gold/20 hover:border-gold/50 transition-all duration-300 relative group"
            >
              <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-gold/30 to-gold/10 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardHeader>
                <div className="text-5xl font-bold text-gold/20 mb-2">{step.number}</div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center text-gold mb-4">
                  {step.icon}
                </div>
                <CardTitle className="text-white text-left">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 leading-relaxed text-left">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
