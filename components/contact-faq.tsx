"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

export default function ContactFAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: "How quickly will I see results?",
      answer:
        "Most users see noticeable changes within 2-3 weeks of consistent training. Major transformations typically occur within 8-12 weeks.",
    },
    {
      question: "Do I need any special equipment?",
      answer:
        "Banana Hai offers workouts for all scenarios - no equipment, dumbbells, barbells, or gym equipment. You can customize based on what you have.",
    },
    {
      question: "Is there a free trial?",
      answer:
        "Yes! Start with our free Starter plan to explore features, or begin a 7-day free trial of the Pro plan to unlock everything.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely. Cancel anytime with no questions asked. No hidden fees or long-term commitments required.",
    },
    {
      question: "How does the AI trainer adapt to me?",
      answer:
        "Our AI learns from your performance data, adapts workout intensity, suggests new exercises, and personalizes rest periods based on your patterns.",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-dark to-gray-950 relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-gold to-gold/60 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-lg text-gray-300">Get answers to common questions about Banana Hai</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <Card
              key={idx}
              className="bg-gradient-to-br from-gray-900/50 to-gray-950 border-gold/20 hover:border-gold/40 transition-all cursor-pointer"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                className="w-full text-left p-6 flex items-start justify-between gap-4"
              >
                <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                <ChevronDown
                  size={24}
                  className={`text-gold flex-shrink-0 transition-transform ${openFAQ === idx ? "rotate-180" : ""}`}
                />
              </button>
              {openFAQ === idx && (
                <CardContent className="pt-0 pb-6">
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
