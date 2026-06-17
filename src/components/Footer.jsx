import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-[#1A1A2E] border-t border-[#F5A623]/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-white">Vexon</span>
              <span className="bg-gradient-to-r from-[#F5A623] to-[#F7C948] bg-clip-text text-transparent">.digital</span>
            </h3>
            <p className="text-gray-400 text-sm">We design and develop digital experiences that help brands grow, scale, and succeed in the digital world.</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-[#F5A623] transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#F5A623] transition">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#F5A623] transition">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#F5A623] transition">Our Work</Link></li>
              <li><Link to="/contact" className="hover:text-[#F5A623] transition">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-[#F5A623] transition cursor-pointer">Web Development</li>
              <li className="hover:text-[#F5A623] transition cursor-pointer">eCommerce</li>
              <li className="hover:text-[#F5A623] transition cursor-pointer">UI/UX Design</li>
              <li className="hover:text-[#F5A623] transition cursor-pointer">Web Applications</li>
              <li className="hover:text-[#F5A623] transition cursor-pointer">SEO & Performance</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2 hover:text-[#F5A623] transition">
                <Mail size={14} className="text-[#F5A623]" /> hello@vexon.digital
              </li>
              <li className="flex items-center gap-2 hover:text-[#F5A623] transition">
                <Phone size={14} className="text-[#F5A623]" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2 hover:text-[#F5A623] transition">
                <MapPin size={14} className="text-[#F5A623]" /> India
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#F5A623]/20 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {year} Vexon.digital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}