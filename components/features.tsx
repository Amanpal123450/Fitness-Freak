import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Brain, BarChart3, Clock, Users, Flame } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: "AI Personal Trainer",
    description: "Customized workout plans adapted to your fitness level, goals, and preferences.",
    color: "from-blue-500/20 to-blue-600/10",
    image: "/feature-ai-trainer.jpg",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Instant Motivation",
    description: "Real-time coaching, form corrections, and motivational cues to push your limits.",
    color: "from-gold/20 to-gold/10",
    image: "/feature-motivation.jpg",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Progress Tracking",
    description: "Detailed analytics and insights to monitor your gains and transformation journey.",
    color: "from-green-500/20 to-green-600/10",
    image: "/feature-tracking.jpg",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Flexible Scheduling",
    description: "Workouts that fit your lifestyle - 15 mins or 90 mins, anytime you want.",
    color: "from-purple-500/20 to-purple-600/10",
    image: "/feature-schedule.jpg",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Community Support",
    description: "Connect with thousands of users, share progress, and stay motivated together.",
    color: "from-pink-500/20 to-pink-600/10",
    image: "/feature-community.jpg",
  },
  {
    icon: <Flame className="w-6 h-6" />,
    title: "Nutrition Plans",
    description: "AI-generated meal plans aligned with your workout routine and preferences.",
    color: "from-orange-500/20 to-orange-600/10",
    image: "/feature-nutrition.jpg",
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 bg-gradient-to-b from-dark to-gray-950">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Everything You Need for{" "}
            <span className="bg-gradient-to-r from-gold to-gold/60 bg-clip-text text-transparent">
              Peak Performance
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
            Our AI-powered platform gives you a complete fitness ecosystem designed by experts, trusted by athletes
            worldwide
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
  <Card
    key={idx}
    className="bg-gradient-to-br from-gray-900/50 to-gray-950 border border-gold/20
    hover:border-gold/60 transition-all duration-300 group hover:shadow-lg 
    hover:shadow-gold/10 overflow-hidden rounded-xl"
  >
    {/* Image Section */}
    <div className="h-44 w-full overflow-hidden relative">
      <Image
        src={feature.image ? feature.image : "/placeholder.svg"}
        alt={feature.title}
        width={600}
        height={300}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />

      {/* Gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
    </div>

    {/* Card Content */}
    <CardHeader>
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} 
        flex items-center justify-center text-gold 
        group-hover:shadow-gold/30 transition-all duration-300`}
      >
        {feature.icon}
      </div>

      <CardTitle className="text-white text-xl mt-3 group-hover:text-gold transition-colors duration-300">
        {feature.title}
      </CardTitle>
    </CardHeader>

    <CardContent>
      <p className="text-gray-400 leading-relaxed">{feature.description}</p>
    </CardContent>
  </Card>
))}

        </div>
      </div>
    </section>
  )
}
