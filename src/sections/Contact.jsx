import { motion } from "framer-motion"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-[#050816] text-white">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] right-[-120px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-120px] left-[-120px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

        {/* LEFT INFO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Let’s Build Something
          </h2>

          <p className="text-gray-400 mt-6">
            Have a project in mind? Let’s discuss how we can help you grow
            your business with modern digital solutions.
          </p>

          <div className="mt-8 space-y-5 text-gray-300">

            <div className="flex items-center gap-3">
              <Mail className="text-blue-500" />
              support@vexon.digital
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-blue-500" />
              +92 300 0000000
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-blue-500" />
              Remote / Global Services
            </div>

          </div>
        </motion.div>

        {/* FORM */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#0b1020] border border-gray-800 rounded-2xl p-8 space-y-5"
        >

          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 bg-[#050816] border border-gray-700 rounded-xl outline-none focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 bg-[#050816] border border-gray-700 rounded-xl outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Project Type"
            className="w-full px-4 py-3 bg-[#050816] border border-gray-700 rounded-xl outline-none focus:border-blue-500"
          />

          <textarea
            rows="5"
            placeholder="Tell us about your project..."
            className="w-full px-4 py-3 bg-[#050816] border border-gray-700 rounded-xl outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 transition rounded-xl font-medium"
          >
            Send Message
          </button>

        </motion.form>

      </div>
    </section>
  )
}