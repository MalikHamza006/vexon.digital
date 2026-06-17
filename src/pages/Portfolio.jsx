<<<<<<< HEAD
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Code, ShoppingBag, Palette, Globe, Zap } from 'lucide-react'

export default function Portfolio() {
  const [filter, setFilter] = useState('All')

  const projects = [
    {
      id: 1,
      title: 'SaaS Dashboard Platform',
      category: 'Web Application',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop',
      description: 'A comprehensive analytics dashboard for SaaS businesses with real-time data visualization.',
      technologies: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
      icon: Globe
    },
    {
      id: 2,
      title: 'Luxury E-Commerce Store',
      category: 'eCommerce',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&auto=format&fit=crop',
      description: 'A premium eCommerce platform for luxury brands with seamless checkout and inventory management.',
      technologies: ['Shopify', 'Liquid', 'GraphQL', 'React'],
      icon: ShoppingBag
    },
    {
      id: 3,
      title: 'Fintech Mobile App',
      category: 'Web Application',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&auto=format&fit=crop',
      description: 'A secure financial management platform with real-time transactions and portfolio tracking.',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'JWT'],
      icon: Globe
    },
    {
      id: 4,
      title: 'Corporate Brand Website',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&auto=format&fit=crop',
      description: 'A modern corporate website with a focus on user experience and brand storytelling.',
      technologies: ['Next.js', 'Tailwind CSS', 'Figma', 'Motion'],
      icon: Palette
    },
    {
      id: 5,
      title: 'Food Delivery App',
      category: 'eCommerce',
      image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&auto=format&fit=crop',
      description: 'A full-featured food delivery platform with real-time order tracking and payment integration.',
      technologies: ['React', 'Firebase', 'Stripe', 'Mapbox'],
      icon: ShoppingBag
    },
    {
      id: 6,
      title: 'Healthcare Management System',
      category: 'Web Application',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop',
      description: 'A HIPAA-compliant healthcare management platform for clinics and hospitals.',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
      icon: Globe
    },
    {
      id: 7,
      title: 'SEO Optimization Tool',
      category: 'Web Application',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop',
      description: 'An AI-powered SEO tool that helps businesses rank higher in search results.',
      technologies: ['Python', 'React', 'AI/ML', 'Elasticsearch'],
      icon: Zap
    },
    {
      id: 8,
      title: 'Creative Agency Portfolio',
      category: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&auto=format&fit=crop',
      description: 'A stunning portfolio website for a creative agency with immersive design and animations.',
      technologies: ['Next.js', 'GSAP', 'Three.js', 'Framer'],
      icon: Palette
    },
  ]

  const categories = ['All', 'Web Application', 'eCommerce', 'UI/UX Design']

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-[#1A1A2E] via-[#16213E] to-[#0F3460]">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#F5A623]/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#F5A623] text-sm font-semibold uppercase tracking-wider">OUR PORTFOLIO</span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6 text-white">
              Our <span className="text-[#F5A623]">Latest Work</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
              Explore our portfolio of successful projects that have helped businesses transform their digital presence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="relative py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === category
                    ? 'bg-[#F5A623] text-[#1A1A2E] shadow-lg shadow-[#F5A623]/25'
                    : 'bg-white/5 text-gray-300 border border-white/10 hover:border-[#F5A623] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => {
              const Icon = project.icon
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 hover:border-[#F5A623] transition-all group"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-[#1A1A2E]/80 backdrop-blur-sm rounded-full border border-[#F5A623]/30">
                      <span className="text-[#F5A623] text-xs font-medium">{project.category}</span>
                    </div>
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#F5A623]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#F5A623]" />
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#F5A623] transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                    
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-[#F5A623]/10 text-[#F5A623] text-xs rounded-md border border-[#F5A623]/20">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 text-gray-400 text-xs">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* View Project Button */}
                    <Link
                      to="#"
                      className="inline-flex items-center gap-2 text-[#F5A623] hover:text-[#F7C948] transition-colors group/link"
                    >
                      <span className="text-sm font-medium">View Project</span>
                      <ExternalLink size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '30+', label: 'Happy Clients' },
              { value: '98%', label: 'Success Rate' },
              { value: '3+', label: 'Years Experience' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center group cursor-pointer"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#F5A623] to-[#F7C948] bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
        
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Have a Project <span className="text-[#F5A623]">in Mind?</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Let's bring your vision to life with our expertise and creativity.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#F5A623] to-[#F7C948] text-[#1A1A2E] rounded-xl font-semibold shadow-lg shadow-[#F5A623]/25 hover:shadow-[#F5A623]/40 transition-all group"
              >
                Start a Project 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
=======
import Portfolio from "../sections/Portfolio"

export default function PortfolioPage() {
  return <Portfolio />
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
}