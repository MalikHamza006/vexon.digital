import { motion } from "framer-motion"
import { Rocket, Smartphone, Search, Code, Shield, Layers } from "lucide-react"

export default function WhyChoose() {
  const stats = [
    {
      icon: Rocket,
      title: "Fast Delivery",
      desc: "Optimized workflows to launch projects quickly without compromising quality.",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      desc: "Every design is fully responsive and optimized for all devices.",
    },
    {
      icon: Search,
      title: "SEO Ready",
      desc: "Built with modern SEO practices to improve visibility and rankings.",
    },
    {
      icon: Code,
      title: "Clean Code",
      desc: "Scalable, maintainable, and production-ready architecture.",
    },
    {
      icon: Shield,
      title: "Secure Systems",
      desc: "Best practices for security and stable application performance.",
    },
    {
      icon: Layers,
      title: "Scalable Design",
      desc: "Systems designed to grow with your business needs.",
    },
  ]

  const steps = [
    "Idea",
    "Research",
    "Strategy",
    "Design",
    "Development",
    "Testing",
    "Launch",
    "Growth",
  ]

  return (
    <section className="relative py-24 bg-[#050816] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Why Choose Vexon.digital
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            We combine design, development, and strategy to build digital
            products that actually grow businesses.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {stats.map((item, i) => {
            const Icon = item.icon

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="bg-[#0b1020] border border-gray-800 rounded-2xl p-6 hover:border-blue-600 transition"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-600/10 border border-blue-600/30 mb-4">
                  <Icon className="text-blue-500" />
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm">
                  {item.desc}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Timeline */}
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-semibold mb-10">
            Our Development Process
          </h3>

          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="px-5 py-2 bg-[#0b1020] border border-gray-800 rounded-full text-sm hover:border-blue-600 transition">
                  {step}
                </div>

                {i !== steps.length - 1 && (
                  <div className="hidden md:block w-6 h-[2px] bg-gray-700"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}