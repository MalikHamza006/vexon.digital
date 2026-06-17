import { motion } from "framer-motion"
import { Globe, Layers, Palette, Rocket } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      desc: "Business websites, corporate sites, and custom web solutions built for performance and scalability.",
      items: ["Business Websites", "Corporate Sites", "Custom Solutions"],
    },
    {
      icon: Layers,
      title: "Full Stack Development",
      desc: "Modern applications with React, Laravel, APIs, dashboards, and admin systems.",
      items: ["React Apps", "Laravel Systems", "APIs & Dashboards"],
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      desc: "Clean, conversion-focused designs for SaaS, mobile apps, and modern websites.",
      items: ["Website Design", "SaaS UI", "Mobile Interfaces"],
    },
    {
      icon: Rocket,
      title: "Digital Growth",
      desc: "Landing pages and optimization strategies that increase conversions and revenue.",
      items: ["Landing Pages", "Conversion Optimization", "Automation"],
    },
  ]

  return (
    <section
      id="services"
      className="relative py-24 bg-[#050816] text-white"
    >
      {/* Background Glow (subtle, no glassmorphism) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Our Premium Services
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            We design and build digital solutions that help businesses scale,
            convert more users, and grow revenue.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="group bg-[#0b1020] border border-gray-800 rounded-2xl p-6 hover:border-blue-600 transition"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-600/10 border border-blue-600/30 mb-5 group-hover:bg-blue-600/20 transition">
                  <Icon className="text-blue-500" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4">
                  {service.desc}
                </p>

                {/* List */}
                <ul className="space-y-2 text-sm text-gray-300">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}