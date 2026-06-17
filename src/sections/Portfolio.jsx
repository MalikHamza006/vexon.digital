import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"

export default function Portfolio() {
  const projects = [
    {
      title: "Restaurant Website",
      category: "Web Design",
      tech: "React + Tailwind",
      description:
        "Modern restaurant website with menu system, reservation flow, and mobile-first UX.",
    },
    {
      title: "Real Estate Platform",
      category: "Full Stack",
      tech: "React + Node + API",
      description:
        "Property listing system with filters, search, and lead generation features.",
    },
    {
      title: "Digital Agency Website",
      category: "Agency Site",
      tech: "React + Animations",
      description:
        "High-end agency website with premium UI and conversion-focused structure.",
    },
    {
      title: "SaaS Landing Page",
      category: "Landing Page",
      tech: "React + Framer Motion",
      description:
        "Conversion-optimized SaaS landing page with modern storytelling UI.",
    },
    {
      title: "E-commerce Store",
      category: "E-commerce",
      tech: "React + API",
      description:
        "Fast, scalable e-commerce store with product filtering and cart system.",
    },
  ]

  return (
    <section
      id="portfolio"
      className="relative py-24 bg-[#050816] text-white"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] right-[-120px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-120px] left-[-120px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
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
            Featured Work
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A selection of projects where we helped businesses build
            better digital experiences and increase conversions.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-[#0b1020] border border-gray-800 rounded-2xl p-6 hover:border-blue-600 transition"
            >

              {/* Fake Project Preview Box */}
              <div className="h-40 bg-[#0f172a] border border-gray-800 rounded-xl mb-5 flex items-center justify-center text-gray-500 text-sm">
                Project Preview
              </div>

              {/* Category */}
              <span className="text-xs text-blue-400">
                {project.category}
              </span>

              {/* Title */}
              <h3 className="text-xl font-semibold mt-2">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mt-2">
                {project.description}
              </p>

              {/* Tech */}
              <p className="text-xs text-gray-500 mt-3">
                {project.tech}
              </p>

              {/* CTA */}
              <button className="mt-5 flex items-center gap-2 text-blue-500 hover:text-blue-400 transition text-sm">
                View Project <ExternalLink size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}