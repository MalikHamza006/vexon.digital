<<<<<<< HEAD
import { motion } from 'framer-motion'
import { ArrowRight, Code, ShoppingBag, Palette, Globe, Zap, CheckCircle2, Star, Sparkles, Rocket, Shield, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home() {
  const services = [
    { 
      icon: Code, 
      title: 'Web Development', 
      desc: 'Custom websites built with modern technologies and clean code.',
      image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400&auto=format&fit=crop'
    },
    { 
      icon: ShoppingBag, 
      title: 'eCommerce Solutions', 
      desc: 'Powerful, secure and scalable online stores that sell and grow.',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&auto=format&fit=crop'
    },
    { 
      icon: Palette, 
      title: 'UI/UX Design', 
      desc: 'Beautiful, user-centered designs that connect visitors to customers.',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&auto=format&fit=crop'
    },
    { 
      icon: Globe, 
      title: 'Web Applications', 
      desc: 'Robust web apps to streamline your operations and boost efficiency.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop'
    },
    { 
      icon: Zap, 
      title: 'SEO & Performance', 
      desc: 'Optimized for search engines and blazing fast loading speeds.',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&auto=format&fit=crop'
    },
  ]

  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'Happy Clients' },
    { value: '99%', label: 'Client Satisfaction' },
    { value: '3+', label: 'Years Experience' },
  ]

  const process = [
    { step: '01', title: 'Discover', desc: 'We understand your goals, audiences, and requirements.' },
    { step: '02', title: 'Plan', desc: 'We create a strategy and structure that sets the foundation.' },
    { step: '03', title: 'Design', desc: 'We design intuitive, engaging experiences that connect.' },
    { step: '04', title: 'Develop', desc: 'We build fast, secure, and scalable solutions.' },
    { step: '05', title: 'Deliver', desc: 'We test, optimize, and launch your project successfully.' },
  ]

  const testimonials = [
    { name: 'Ruth Sharma', role: 'CEO, Freevars', text: 'Vexon digital transformed our ideas into a powerful digital product. Highly professional and creative team!', rating: 5 },
    { name: 'Ariel Hatha', role: 'Marketing Head, Decathlon', text: 'Our sales increased by 30% after the new website. The experience was smooth from start to finish.', rating: 5 },
    { name: 'Aqon Verma', role: 'Founder, Infraas', text: 'Their attention to detail and technical expertise is unmatched. Truly a reliable partner!', rating: 5 },
  ]

  return (
    <div className="overflow-hidden bg-gray-50">
      {/* Hero Section - Centered Content, No Image */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-[#1A1A2E] via-[#16213E] to-[#0F3460]">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
        
        {/* Soft Glow Effects */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#F5A623]/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 w-full text-center">
          <div>
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/20 mb-6"
            >
              <Sparkles size={14} className="text-[#F5A623]" />
              <span className="text-[#F5A623] text-sm font-semibold">Award Winning Agency</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
            >
              Digital Experiences{' '}
              <span className="bg-gradient-to-r from-[#F5A623] to-[#F7C948] bg-clip-text text-transparent relative inline-block">
                That Drive Results
                <motion.span
                  className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#F5A623] to-[#F7C948] rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto"
            >
              We design and develop high-performance websites and web applications that help brands stand out and scale fast.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 mt-8 justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="group relative px-6 py-3 bg-gradient-to-r from-[#F5A623] to-[#F7C948] text-[#1A1A2E] rounded-lg font-medium inline-flex items-center gap-2 overflow-hidden shadow-lg shadow-[#F5A623]/25 hover:shadow-[#F5A623]/40 transition-all duration-300"
                >
                  <span className="relative z-10">Start a Project</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="relative z-10"
                  >
                    <ArrowRight size={18} />
                  </motion.div>
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/portfolio"
                  className="px-6 py-3 border-2 border-[#F5A623]/50 text-white rounded-lg font-medium hover:bg-[#F5A623]/10 hover:border-[#F5A623] transition-all duration-300 inline-flex items-center gap-2"
                >
                  View Our Work
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 mt-12 pt-6 border-t border-white/10 justify-center"
            >
              {['Modern Design', 'Clean Code', 'Fast Performance', 'Scalable Solutions'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 size={18} className="text-[#F5A623]" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
        
 
      </section>

      {/* What We Do Section - With Images and Descriptions */}
      <section className="relative py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#F5A623] text-sm font-semibold uppercase tracking-wider">WHAT WE DO</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#1A1A2E]">
              End-to-end Web Solutions for Modern Businesses
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-[#F5A623] transition-all group shadow-sm hover:shadow-lg"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-[#F5A623]/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5 text-[#F5A623]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#1A1A2E] group-hover:text-[#F5A623] transition-colors">{service.title}</h3>
                    </div>
                    <p className="text-slate-600 text-sm">{service.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#1A1A2E]/5 via-white to-[#F5A623]/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center group cursor-pointer"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#1A1A2E] to-[#F5A623] bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-slate-600 text-sm mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="relative py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1A1A2E]">Solutions That Make an Impact</h2>
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-[#F5A623] hover:text-[#F7C948] transition-colors group">
              View All Projects 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'SaaS Platform', category: 'Web Development' },
              { title: 'E-Commerce Store', category: 'eCommerce' },
              { title: 'Fintech Dashboard', category: 'Web Application' },
              { title: 'Corporate Website', category: 'UI/UX Design' },
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-[#F5A623]/10 to-[#F7C948]/10 rounded-2xl p-6 border border-[#F5A623]/20 cursor-pointer group shadow-sm hover:shadow-lg hover:border-[#F5A623] transition-all"
              >
                <h3 className="text-xl font-bold mb-2 text-[#1A1A2E] group-hover:text-[#F5A623] transition-colors">{project.title}</h3>
                <p className="text-slate-600 text-sm">{project.category}</p>
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                  className="h-0.5 bg-gradient-to-r from-[#F5A623] to-[#F7C948] mt-4"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1A1A2E]">OUR PROCESS</h2>
            <p className="text-slate-600 text-lg">Simple Steps, Powerful Results</p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 mx-auto bg-gradient-to-br from-[#1A1A2E] to-[#F5A623] rounded-2xl flex items-center justify-center text-2xl font-bold text-white mb-4 shadow-lg group-hover:shadow-[#F5A623]/25 transition-all"
                >
                  {step.step}
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-[#1A1A2E] group-hover:text-[#F5A623] transition-colors">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1A1A2E]">Trusted by Brands. Loved by Clients.</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#F5A623] transition-all group shadow-sm hover:shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#F5A623] fill-[#F5A623]" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">"{testimonial.text}"</p>
                <div className="pt-3 border-t border-slate-200">
                  <p className="font-semibold text-[#1A1A2E] group-hover:text-[#F5A623] transition-colors">{testimonial.name}</p>
                  <p className="text-slate-500 text-xs">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-[#1A1A2E] via-[#16213E] to-[#0F3460]">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />
        
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#F5A623] to-[#F7C948] rounded-full flex items-center justify-center shadow-lg shadow-[#F5A623]/25"
            >
              <Rocket size={28} className="text-[#1A1A2E]" />
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Build Something Amazing Together?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Let's create digital experiences that drive real results for your business.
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
=======
import Hero from "../sections/Hero"
import Services from "../sections/Services"
import Portfolio from "../sections/Portfolio"
import WhyChoose from "../sections/WhyChoose"
import Testimonials from "../sections/Testimonials"

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <WhyChoose />
      <Testimonials />
    </>
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
  )
}