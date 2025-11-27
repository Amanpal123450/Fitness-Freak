"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Sign in attempt:", { email, password })
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-dark via-dark/95 to-gray-950 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center py-20">
            {/* Left - Form Section */}
            <div className="space-y-8">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                  Welcome <span className="text-gold">Back</span>
                </h1>
                <p className="text-gray-400 text-lg">Sign in to continue your fitness journey with Banana Hai</p>
              </div>

              <form onSubmit={handleSignIn} className="space-y-6">
                {/* Email Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 text-gold/60 w-5 h-5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-12 pr-4 py-3 bg-gray-900/50 border border-gold/30 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 text-gold/60 w-5 h-5" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-12 py-3 bg-gray-900/50 border border-gold/30 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-gold/60 hover:text-gold transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex justify-between items-center text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gold/30 bg-gray-900" />
                    <span className="text-gray-400">Remember me</span>
                  </label>
                  <Link href="#" className="text-gold hover:text-gold-light transition-colors">
                    Forgot password?
                  </Link>
                </div>

                {/* Sign In Button */}
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-gold to-gold/80 text-dark hover:shadow-lg hover:shadow-gold/20 transition-all font-semibold py-3 flex items-center justify-center gap-2"
                >
                  Sign In <ArrowRight className="w-4 h-4" />
                </Button>
              </form>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gold/20"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-dark text-gray-400">Or continue with</span>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button className="py-3 px-4 bg-gray-900/50 border border-gold/20 rounded-lg text-gray-300 hover:border-gold/50 hover:bg-gray-900/80 transition-all font-medium">
                  Google
                </button>
                <button className="py-3 px-4 bg-gray-900/50 border border-gold/20 rounded-lg text-gray-300 hover:border-gold/50 hover:bg-gray-900/80 transition-all font-medium">
                  Apple
                </button>
              </div>

              {/* Sign Up Link */}
              <p className="text-center text-gray-400">
                {"Don't have an account? "}
                <Link href="#" className="text-gold hover:text-gold-light font-semibold transition-colors">
                  Sign up
                </Link>
              </p>
            </div>

            {/* Right - Image Section */}
            <div className="hidden md:block relative">
              <div className="relative h-[600px] rounded-2xl overflow-hidden border border-gold/20 bg-gradient-to-br from-gold/10 to-transparent">
                <img src="/fit-person-doing-yoga-meditation-relaxation-fitnes.jpg" alt="Fitness meditation" className="w-full h-full object-cover" />
                {/* Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent flex flex-col justify-end p-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white">Your Fitness Journey Starts Here</h3>
                    <p className="text-gray-300">
                      Join thousands of users transforming their lives with AI-powered coaching.
                    </p>
                    <div className="flex gap-2 pt-4">
                      <div className="w-2 h-2 rounded-full bg-gold"></div>
                      <div className="w-2 h-2 rounded-full bg-gold/50"></div>
                      <div className="w-2 h-2 rounded-full bg-gold/30"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-gold/20 to-gold/5 p-6 rounded-xl border border-gold/30 backdrop-blur-sm">
                <div className="text-2xl font-bold text-gold">50K+</div>
                <div className="text-sm text-gray-300">Active Users</div>
              </div>

              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-gold/20 to-gold/5 p-6 rounded-xl border border-gold/30 backdrop-blur-sm">
                <div className="text-2xl font-bold text-gold">4.9★</div>
                <div className="text-sm text-gray-300">App Rating</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
