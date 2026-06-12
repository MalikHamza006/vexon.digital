import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-[#050816] text-white pt-24 pb-10 border-t border-gray-900">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Top CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Let’s Build Something Great
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Ready to grow your business with modern digital solutions?
          </p>

          <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-xl font-medium">
            Get in Touch
          </button>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid md:grid-cols-4 gap-10 border-t border-gray-900 pt-12">

          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold">
              Vexon<span className="text-blue-500">.digital</span>
            </h3>
            <p className="text-gray-400 text-sm mt-4">
              A digital growth agency focused on building high-performance websites and scalable solutions.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white transition cursor-pointer">Web Development</li>
              <li className="hover:text-white transition cursor-pointer">Full Stack Development</li>
              <li className="hover:text-white transition cursor-pointer">UI/UX Design</li>
              <li className="hover:text-white transition cursor-pointer">Digital Growth</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white transition cursor-pointer">About Us</li>
              <li className="hover:text-white transition cursor-pointer">Portfolio</li>
              <li className="hover:text-white transition cursor-pointer">Blog</li>
              <li className="hover:text-white transition cursor-pointer">Careers</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white transition cursor-pointer flex items-center gap-1">
                Email Us <ArrowUpRight size={14} />
              </li>
              <li className="hover:text-white transition cursor-pointer">
                WhatsApp Support
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Book Consultation
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-900 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">

          <p>
            © {year} Vexon.digital. All rights reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-white transition cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition cursor-pointer">Terms</span>
            <span className="hover:text-white transition cursor-pointer">Support</span>
          </div>

        </div>

      </div>
    </footer>
  )
}