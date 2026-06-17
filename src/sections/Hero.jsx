import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#050816] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl w-full px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            We Build Digital Experiences That Grow Businesses.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-gray-300 text-lg max-w-xl"
          >
            From high-converting websites to modern digital solutions,
            Vexon.digital helps businesses establish a powerful online presence
            and attract more customers.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap gap-4 mt-8"
          >

            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-xl font-medium flex items-center gap-2">
              Get Free Consultation <ArrowRight size={18} />
            </button>

            <button className="px-6 py-3 border border-gray-600 hover:border-white transition rounded-xl font-medium">
              View Our Work
            </button>

          </motion.div>

        </div>

        {/* RIGHT SIDE (Mock UI Preview) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >

          {/* Laptop Mock */}
          <div className="bg-[#0b1020] border border-gray-800 rounded-2xl p-4 shadow-2xl">

            {/* Fake Browser Bar */}
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>

            {/* Dashboard UI */}
            <div className="space-y-3">
              <div className="h-4 bg-blue-500/40 rounded w-3/4"></div>
              <div className="h-4 bg-purple-500/40 rounded w-1/2"></div>
              <div className="h-4 bg-cyan-500/40 rounded w-2/3"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-6 -right-6 bg-[#111827] border border-gray-700 p-3 rounded-xl text-xs">
              🚀 +120% Growth
            </div>

            <div className="absolute -bottom-6 -left-6 bg-[#111827] border border-gray-700 p-3 rounded-xl text-xs">
              ⚡ Fast Performance
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  )
}