import { motion } from "framer-motion"
import { Star } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "Client Name",
      company: "Startup Company",
      role: "Founder",
      review:
        "Vexon.digital transformed our online presence. The website looks modern, loads fast, and actually brings us leads.",
      rating: 5,
    },
    {
      name: "Client Name",
      company: "E-commerce Brand",
      role: "CEO",
      review:
        "Excellent work quality and communication. The team delivered exactly what we needed for our business growth.",
      rating: 5,
    },
    {
      name: "Client Name",
      company: "SaaS Startup",
      role: "Product Manager",
      review:
        "The UI/UX design was clean and conversion-focused. We saw an immediate improvement in user engagement.",
      rating: 5,
    },
  ]

  return (
    <section className="relative py-24 bg-[#050816] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-150px] right-[-150px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-150px] left-[-150px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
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
            What Clients Say
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Real feedback from businesses we’ve helped grow with modern digital solutions.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-[#0b1020] border border-gray-800 rounded-2xl p-6 hover:border-blue-600 transition"
            >

              {/* Stars */}
              <div className="flex gap-1 mb-4 text-yellow-400">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                "{item.review}"
              </p>

              {/* Client Info */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-gray-500 text-xs">
                    {item.role} — {item.company}
                  </p>
                </div>

                {/* Avatar Placeholder */}
                <div className="w-10 h-10 rounded-full bg-gray-800 border border-gray-700"></div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}