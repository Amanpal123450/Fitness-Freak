"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

export default function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for beginners",
      features: ["3 AI-generated workouts/week", "Basic progress tracking", "Community access", "Mobile app"],
      cta: "Get Started",
      highlight: false,
    },
    {
      name: "Pro",
      price: "$9.99",
      billing: "/month",
      description: "Most popular choice",
      features: [
        "Unlimited AI workouts",
        "Real-time form correction",
        "Personalized nutrition plans",
        "Advanced analytics",
        "Priority support",
        "Ad-free experience",
      ],
      cta: "Start Free Trial",
      highlight: true,
    },
    {
      name: "Elite",
      price: "$19.99",
      billing: "/month",
      description: "For serious athletes",
      features: [
        "Everything in Pro",
        "1-on-1 coaching calls/month",
        "Custom meal prep guides",
        "Advanced performance metrics",
        "Early access to new features",
        "Exclusive community channel",
      ],
      cta: "Upgrade Now",
      highlight: false,
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950 to-dark relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-gold/8 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-balance">
            Simple, Transparent{" "}
            <span className="bg-gradient-to-r from-gold to-gold/60 bg-clip-text text-red-600">Pricing</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Choose the plan that fits your fitness journey. Start free, upgrade anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
         {plans.map((plan, idx) => (
        <div
          key={idx}
          className={`relative p-8 rounded-2xl shadow-lg transition-all duration-300 
          ${
            plan.highlight
              ? "bg-gradient-to-br from-yellow-500/30 to-yellow-500/10 border-2 border-yellow-400 scale-[1.05]"
              : "bg-gradient-to-br from-gray-900/60 to-gray-950 border border-yellow-500/20"
          }
          hover:shadow-yellow-500/20 hover:scale-[1.03]`}
        >

          {/* 🔥 Tag for MOST POPULAR */}
          {plan.highlight && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-xs font-bold">
              MOST POPULAR
            </div>
          )}

          <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
          <p className="text-4xl font-extrabold mb-2">
            {plan.price}
            <span className="text-sm font-medium opacity-70">{plan.billing}</span>
          </p>
          <p className="opacity-80 mb-6">{plan.description}</p>

          <ul className="space-y-2 text-sm mb-6">
            {plan.features.map((item, i) => (
              <li key={i} className="flex gap-2">
                <span>🔥</span> {item}
              </li>
            ))}
          </ul>

          <button
            className={`w-full py-3 rounded-xl font-semibold 
              ${
                plan.highlight
                  ? "bg-yellow-400 text-black hover:bg-yellow-300"
                  : "bg-gray-800 hover:bg-gray-700"
              }`}
          >
            {plan.cta}
          </button>
        </div>
      ))}
        </div>
      </div>
    </section>
  )
}
