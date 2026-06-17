import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

export default function About() {
  const points = [
    "Modern, scalable web solutions",
    "Conversion-focused UI/UX design",
    "Full-stack development expertise",
    "SEO & performance optimized builds",
  ]

  return (
    <section id="about" className="relative py-24 bg-[#050816] text-white">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            About Vexon.digital
          </h2>

          <p className="text-gray-400 mt-6 leading-relaxed">
            We are a digital growth-focused agency building modern websites,
            web apps, and digital experiences that help businesses scale,
            convert, and grow revenue.
          </p>

          <p className="text-gray-400 mt-4 leading-relaxed">
            Our approach combines design thinking, engineering precision,
            and performance optimization to deliver real business impact.
          </p>

          {/* Points */}
          <div className="mt-8 space-y-3">
            {points.map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-300">
                <CheckCircle className="text-blue-500" size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#0b1020] border border-gray-800 rounded-2xl p-8"
        >

          <h3 className="text-xl font-semibold mb-6">
            Our Mission
          </h3>

          <p className="text-gray-400 leading-relaxed">
            To help businesses build powerful digital identities through
            high-performance websites and modern digital solutions that
            drive measurable growth.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="p-4 border border-gray-800 rounded-xl">
              <h4 className="text-blue-500 font-bold text-2xl">100%</h4>
              <p className="text-sm text-gray-400">Client Focus</p>
            </div>

            <div className="p-4 border border-gray-800 rounded-xl">
              <h4 className="text-blue-500 font-bold text-2xl">24/7</h4>
              <p className="text-sm text-gray-400">Support Mindset</p>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  )
}