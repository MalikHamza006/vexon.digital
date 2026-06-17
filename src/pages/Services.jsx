<<<<<<< HEAD
import { motion } from 'framer-motion'
import { Code, ShoppingBag, Palette, Globe, Zap, Shield, Server, Users, BarChart, Smartphone, Cloud, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Services() {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom websites built with modern technologies and clean code. We create responsive, fast, and scalable web solutions.',
      features: ['React/Next.js', 'Node.js', 'Tailwind CSS', 'API Integration'],
      gradient: 'from-[#F5A623]/20 to-[#F7C948]/20'
    },
    {
      icon: ShoppingBag,
      title: 'eCommerce Solutions',
      description: 'Powerful, secure and scalable online stores that sell and grow. Complete eCommerce platforms with payment integration.',
      features: ['Shopify', 'WooCommerce', 'Payment Gateways', 'Inventory Management'],
      gradient: 'from-[#F5A623]/20 to-[#F7C948]/20'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered designs that connect visitors to customers. We create intuitive interfaces that drive engagement.',
      features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems'],
      gradient: 'from-[#F5A623]/20 to-[#F7C948]/20'
    },
    {
      icon: Globe,
      title: 'Web Applications',
      description: 'Robust web apps to streamline your operations and boost efficiency. Custom solutions for complex business needs.',
      features: ['SaaS Platforms', 'Dashboards', 'CRM/ERP', 'Real-time Apps'],
      gradient: 'from-[#F5A623]/20 to-[#F7C948]/20'
    },
    {
      icon: Zap,
      title: 'SEO & Performance',
      description: 'Optimized for search engines and blazing fast loading speeds. We ensure your site ranks high and performs well.',
      features: ['SEO Audits', 'Speed Optimization', 'Analytics Setup', 'Content Strategy'],
      gradient: 'from-[#F5A623]/20 to-[#F7C948]/20'
    },
    {
      icon: Shield,
      title: 'Security & Maintenance',
      description: 'Keep your website secure and up-to-date. Regular maintenance, security monitoring, and performance optimization.',
      features: ['Security Audits', 'SSL Certificates', 'Backup Solutions', '24/7 Monitoring'],
      gradient: 'from-[#F5A623]/20 to-[#F7C948]/20'
    },
  ]

  const process = [
    { step: '01', title: 'Discovery', desc: 'We understand your goals and requirements.' },
    { step: '02', title: 'Strategy', desc: 'We create a roadmap for success.' },
    { step: '03', title: 'Design', desc: 'We craft beautiful, user-centered designs.' },
    { step: '04', title: 'Development', desc: 'We build with clean, scalable code.' },
    { step: '05', title: 'Launch', desc: 'We deploy and monitor your success.' },
  ]

  const benefits = [
    { icon: Users, title: 'Expert Team', desc: 'Skilled developers and designers' },
    { icon: BarChart, title: 'Results Driven', desc: 'Focus on measurable outcomes' },
    { icon: Smartphone, title: 'Responsive Design', desc: 'Perfect on all devices' },
    { icon: Cloud, title: 'Cloud Solutions', desc: 'Scalable infrastructure' },
  ]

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
            <span className="text-[#F5A623] text-sm font-semibold uppercase tracking-wider">OUR SERVICES</span>
            <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-6 text-white">
              Comprehensive Web Solutions
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
              We provide end-to-end web services tailored to your business needs. From design to development, we've got you covered.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-6">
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
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-[#F5A623] transition-all group"
                >
                  <div className="w-12 h-12 bg-[#F5A623]/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#F5A623] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, i) => (
                      <span key={i} className="px-3 py-1 bg-[#F5A623]/10 text-[#F5A623] text-xs rounded-full border border-[#F5A623]/20">
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-20 bg-white/5">
        <div className="absolute inset-0 bg-grid-white/[0.03] bg-[size:50px_50px]" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#F5A623] text-sm font-semibold uppercase tracking-wider">WHY CHOOSE US</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-white">
              Built for <span className="text-[#F5A623]">Success</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-[#F5A623] transition-all text-center group"
                >
                  <div className="w-14 h-14 bg-[#F5A623]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-[#F5A623]" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm">{benefit.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#F5A623] text-sm font-semibold uppercase tracking-wider">OUR PROCESS</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-white">How We <span className="text-[#F5A623]">Work</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-5 gap-6">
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
                  className="w-16 h-16 mx-auto bg-gradient-to-br from-[#F5A623] to-[#F7C948] rounded-2xl flex items-center justify-center text-2xl font-bold text-[#1A1A2E] mb-4 shadow-lg group-hover:shadow-[#F5A623]/25 transition-all"
                >
                  {step.step}
                </motion.div>
                <h3 className="text-white font-semibold mb-2 group-hover:text-[#F5A623] transition-colors">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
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
              Ready to Start <span className="text-[#F5A623]">Your Project?</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Let's discuss your requirements and create something amazing together.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#F5A623] to-[#F7C948] text-[#1A1A2E] rounded-xl font-semibold shadow-lg shadow-[#F5A623]/25 hover:shadow-[#F5A623]/40 transition-all group"
              >
                Get Started 
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
=======
import Services from "../sections/Services"

export default function ServicesPage() {
  return <Services />
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
}