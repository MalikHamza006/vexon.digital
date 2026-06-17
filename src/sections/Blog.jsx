import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

export default function Blog() {
  const posts = [
    {
      title: "How Modern Websites Increase Business Conversion Rates",
      category: "Web Development",
      date: "June 2026",
      desc: "Learn how UI/UX, performance, and structure directly impact your revenue and user engagement.",
    },
    {
      title: "React Performance Optimization Best Practices",
      category: "Frontend",
      date: "June 2026",
      desc: "Advanced techniques to make React apps faster, scalable, and production-ready.",
    },
    {
      title: "Why Every Business Needs a Digital Growth Strategy",
      category: "Business",
      date: "June 2026",
      desc: "Understand how digital presence impacts brand authority and customer acquisition.",
    },
    {
      title: "UI/UX Principles That Drive User Engagement",
      category: "Design",
      date: "June 2026",
      desc: "Core design principles that improve usability, retention, and conversions.",
    },
  ]

  return (
    <section id="blog" className="relative py-24 bg-[#050816] text-white">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full" />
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
            Insights & Blog
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            We share knowledge about web development, UI/UX, and digital growth strategies.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-[#0b1020] border border-gray-800 rounded-2xl p-6 hover:border-blue-600 transition"
            >

              {/* Thumbnail */}
              <div className="h-32 bg-[#0f172a] border border-gray-800 rounded-xl mb-4 flex items-center justify-center text-gray-500 text-sm">
                Blog Image
              </div>

              {/* Category + Date */}
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span className="text-blue-400">{post.category}</span>
                <span>{post.date}</span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold leading-snug">
                {post.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mt-2">
                {post.desc}
              </p>

              {/* Read More */}
              <button className="mt-4 flex items-center gap-2 text-blue-500 hover:text-blue-400 transition text-sm">
                Read More <ArrowUpRight size={16} />
              </button>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  )
}