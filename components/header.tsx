"use client"

import { useState } from "react"
import { Menu, X, Dumbbell } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-dark via-dark to-dark/95 border-b border-gold/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold/60 flex items-center justify-center">
              <Dumbbell size={24} className="text-dark" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white leading-none">Fitness Freak</span>
              <span className="text-xs text-gold font-medium">AI Fitness Coach</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            <Link href="/features" className="text-gray-300 hover:text-gold transition-colors duration-200">
              Features
            </Link>
            <Link href="/testimonials" className="text-gray-300 hover:text-gold transition-colors duration-200">
              Testimonials
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-gold transition-colors duration-200">
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex gap-3">
            <Link href="/signin">
              <Button
                variant="outline"
                className="border-gold/50 text-gold hover:bg-gold/10 hover:border-gold bg-transparent"
              >
                Sign In
              </Button>
            </Link>
            <Button className="bg-gradient-to-r from-gold to-gold/80 text-dark hover:shadow-lg hover:shadow-gold/20 transition-all">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gold" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2">
            <Link href="/features" className="block text-gray-300 hover:text-gold py-2 transition">
              Features
            </Link>
            <Link href="/testimonials" className="block text-gray-300 hover:text-gold py-2 transition">
              Testimonials
            </Link>
            <Link href="/contact" className="block text-gray-300 hover:text-gold py-2 transition">
              Contact
            </Link>
            <div className="flex gap-2 pt-4">
              <Link href="/signin" className="flex-1">
                <Button variant="outline" className="w-full border-gold text-gold bg-transparent">
                  Sign In
                </Button>
              </Link>
              <Button className="flex-1 bg-gold text-dark">Get Started</Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
