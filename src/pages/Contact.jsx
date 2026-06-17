<<<<<<< HEAD
import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="pt-32 min-h-screen bg-gradient-to-br from-[#1A1A2E] via-[#16213E] to-[#0F3460]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Contact Info */}
          <div>
            <h1 className="text-5xl font-bold mb-6 text-white">Let's Talk</h1>
            <p className="text-gray-300 text-lg mb-8">Have a project in mind? We'd love to hear about it.</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-300 hover:text-[#F5A623] transition-colors">
                <Mail className="text-[#F5A623]" size={20} />
                <span>hello@vexon.digital</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-[#F5A623] transition-colors">
                <Phone className="text-[#F5A623]" size={20} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-[#F5A623] transition-colors">
                <MapPin className="text-[#F5A623]" size={20} />
                <span>India</span>
              </div>
            </div>
          </div>
          
          {/* Right Column - Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-[#F5A623] text-xl mb-2 font-semibold">✓ Message Sent!</div>
                <p className="text-gray-300">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#F5A623] text-white placeholder-gray-400 transition-all" 
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#F5A623] text-white placeholder-gray-400 transition-all" 
                />
                <textarea 
                  rows="5" 
                  placeholder="Your Message" 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-[#F5A623] text-white placeholder-gray-400 transition-all" 
                />
                <button 
                  type="submit" 
                  className="w-full py-3 bg-gradient-to-r from-[#F5A623] to-[#F7C948] text-[#1A1A2E] rounded-lg font-semibold inline-flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#F5A623]/25 transition-all duration-300"
                >
                  Send Message <Send size={18} />
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
=======
import Contact from "../sections/Contact"

export default function ContactPage() {
  return <Contact />
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
}