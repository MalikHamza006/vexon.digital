<<<<<<< HEAD
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
=======
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
<<<<<<< HEAD
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
=======

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
  ]

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
<<<<<<< HEAD
        scrolled
          ? 'bg-[#1A1A2E]/90 backdrop-blur-md border-b border-[#F5A623]/20 shadow-lg'
          : 'bg-[#1A1A2E]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          <span className="text-white">Vexon</span>
          <span className="bg-gradient-to-r from-[#F5A623] to-[#F7C948] bg-clip-text text-transparent">.digital</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
=======
        scrolled ? "bg-[#050816] border-b border-gray-800" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="text-white font-bold text-xl">
          Vexon<span className="text-blue-500">.digital</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm">
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
<<<<<<< HEAD
              className={`transition text-sm font-medium ${
                location.pathname === link.path
                  ? 'text-[#F5A623]'
                  : 'text-gray-400 hover:text-white'
=======
              className={`transition ${
                location.pathname === link.path
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

<<<<<<< HEAD
        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="px-5 py-2 bg-gradient-to-r from-[#F5A623] to-[#F7C948] text-[#1A1A2E] rounded-lg font-medium hover:shadow-lg hover:shadow-[#F5A623]/25 transition-all"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
=======
        {/* CTA */}
        <div className="hidden md:block">
          <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg">
            Get Started
          </button>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
<<<<<<< HEAD
          animate={{ height: 'auto', opacity: 1 }}
          className="md:hidden bg-[#1A1A2E] border-t border-[#F5A623]/20 px-6 py-4"
        >
          <div className="flex flex-col gap-4">
=======
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden bg-[#050816] border-t border-gray-800 px-6 py-4"
        >
          <div className="flex flex-col gap-4 text-gray-300">
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
<<<<<<< HEAD
                className="text-gray-400 hover:text-white transition"
=======
                className="hover:text-white transition"
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
<<<<<<< HEAD
            <Link
              to="/contact"
              className="mt-3 px-5 py-2 bg-gradient-to-r from-[#F5A623] to-[#F7C948] text-[#1A1A2E] rounded-lg text-center font-medium"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
=======

            <button className="mt-3 px-5 py-2 bg-blue-600 rounded-lg">
              Get Started
            </button>
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}