"use client";
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Arjun Patel",
    role: "Fitness Enthusiast",
    content:
      "Banana Hai completely changed my fitness routine. The AI coach understands my goals better than any human trainer! I've lost 12kg in 3 months.",
    rating: 5,
    avatar: "/fitness-man-avatar.jpg",
    bgImage: "/testimonial-bg-1.jpg",
    improvement: "12kg Lost",
  },
  {
    name: "Priya Singh",
    role: "Corporate Professional",
    content:
      "Finally found an app that fits my busy schedule. 20-minute workouts that deliver real results. My energy levels have skyrocketed!",
    rating: 5,
    avatar: "/fitness-woman-avatar.jpg",
    bgImage: "/testimonial-bg-2.jpg",
    improvement: "Energy +150%",
  },
  {
    name: "Rohit Kumar",
    role: "Marathon Runner",
    content:
      "The progress tracking features are insane. I can see exactly how I'm improving every single week. My running speed increased by 20%!",
    rating: 5,
    avatar: "/fitness-runner-avatar.jpg",
    bgImage: "/testimonial-bg-3.jpg",
    improvement: "Speed +20%",
  },
  {
    name: "Divya Sharma",
    role: "Yoga Instructor",
    content:
      "As a trainer myself, I was skeptical. But Banana Hai's personalization is phenomenal. My flexibility classes improved significantly.",
    rating: 5,
    avatar: "/diverse-woman-avatar.png",
    bgImage: "/testimonial-bg-1.jpg",
    improvement: "Flexibility +35%",
  },
  {
    name: "Vikram Desai",
    role: "Businessman",
    content:
      "The nutrition integration with workouts is game-changing. Lost 15kg while maintaining my muscle mass. Highly recommend!",
    rating: 5,
    avatar: "/man-avatar.png",
    bgImage: "/testimonial-bg-2.jpg",
    improvement: "15kg Lost",
  },
  {
    name: "Neha Gupta",
    role: "Student",
    content:
      "Never thought I'd stick to a fitness routine. Banana Hai's gamification keeps me motivated. This app is addictive in the best way!",
    rating: 5,
    avatar: "/diverse-girl-avatar.png",
    bgImage: "/testimonial-bg-3.jpg",
    improvement: "Strength +40%",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 bg-gradient-to-b from-gray-950 to-dark overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-gold/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Join Thousands of{" "}
            <span className="bg-gradient-to-r from-gold to-gold/60 bg-clip-text text-transparent">Fitness Winners</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Real transformations from real people who trusted Banana Hai with their fitness journey
          </p>
          <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl mx-auto">
            <div className="bg-gray-900/50 border border-gold/20 rounded-lg p-4">
              <p className="text-2xl font-bold text-gold">50K+</p>
              <p className="text-gray-400 text-sm">Active Users</p>
            </div>
            <div className="bg-gray-900/50 border border-gold/20 rounded-lg p-4">
              <p className="text-2xl font-bold text-gold">4.9★</p>
              <p className="text-gray-400 text-sm">App Rating</p>
            </div>
            <div className="bg-gray-900/50 border border-gold/20 rounded-lg p-4">
              <p className="text-2xl font-bold text-gold">1M+</p>
              <p className="text-gray-400 text-sm">Workouts Done</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="bg-gradient-to-br from-gray-900/50 to-gray-950 border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10 overflow-hidden group h-full"
            >
              {/* Background Image */}
              <div className="h-32 overflow-hidden relative">
                <img
                  src={testimonial.bgImage || "/placeholder.svg"}
                  alt="Background"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 opacity-60"
                  onError={(e) => {
                    e.currentTarget.src = "/fitness-background.jpg"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
                <div className="absolute top-3 right-3 bg-gold text-gray-950 px-3 py-1 rounded-full text-xs font-bold">
                  {testimonial.improvement}
                </div>
              </div>

              <CardContent className="pt-6">
                {/* Star Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-300 mb-6 leading-relaxed text-sm">"{testimonial.content}"</p>

                {/* User Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-gold/10">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-gold/30 object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/diverse-avatars.png"
                    }}
                  />
                  <div>
                    <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                    <p className="text-gold text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-gold/10 to-gold/5 border border-gold/20 rounded-2xl p-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Start Your Transformation?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already achieved their fitness goals with Banana Hai
          </p>
          <button className="bg-gold text-gray-950 px-8 py-3 rounded-lg font-bold hover:bg-gold-light transition-colors">
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  )
}
