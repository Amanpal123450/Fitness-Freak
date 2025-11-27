import { Mail, Phone, Linkedin, Twitter, Instagram, MapPin, Dumbbell } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-gray-950 to-dark border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold/60 flex items-center justify-center">
                <Dumbbell size={18} className="text-dark" />
              </div>
              <span className="text-lg font-bold text-white">Banana Hai</span>
            </div>
            <p className="text-gray-400 leading-relaxed">Transform your fitness journey with AI-powered coaching.</p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#features" className="hover:text-gold transition-colors duration-200">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Download App
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors duration-200">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2 hover:text-gold transition-colors">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <a href="mailto:hello@bananahai.com" className="hover:text-gold">
                  hello@bananahai.com
                </a>
              </li>
              <li className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a href="tel:+919999999999">+91 9999 999 999</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-gold flex-shrink-0 mt-1" />
                <span>Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="border-t border-gold/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2025 Banana Hai. All rights reserved.</p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2.5 rounded-lg bg-gold/10 text-gold hover:bg-gradient-to-r hover:from-gold hover:to-gold/80 hover:text-dark transition-all duration-200 hover:shadow-lg hover:shadow-gold/20"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-lg bg-gold/10 text-gold hover:bg-gradient-to-r hover:from-gold hover:to-gold/80 hover:text-dark transition-all duration-200 hover:shadow-lg hover:shadow-gold/20"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-lg bg-gold/10 text-gold hover:bg-gradient-to-r hover:from-gold hover:to-gold/80 hover:text-dark transition-all duration-200 hover:shadow-lg hover:shadow-gold/20"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
