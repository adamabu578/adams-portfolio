"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "My Skills", href: "#skills" },
    { label: "My Work", href: "#work" },
    { label: "Contact Me", href: "#contact" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <nav className="sticky top-0 z-50 bg-primary/80 backdrop-blur-md border-b border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-accent font-bold text-lg">ADAMU ABU</span>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            className="hidden md:flex items-center gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {navItems.map((item) => (
              <motion.div key={item.label} variants={itemVariants}>
                <Link href={item.href} className="text-foreground hover:text-accent transition-colors text-sm">
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Theme & Language Toggle */}
          <div className="flex items-center gap-4">
            <motion.button
              className="w-8 h-8 rounded-full bg-accent text-primary flex items-center justify-center text-sm font-bold hover:opacity-90 transition-opacity"
              whileHover={{ scale: 1.1, rotate: 20 }}
              whileTap={{ scale: 0.95 }}
            >
              🌙
            </motion.button>
            <motion.button
              className="w-8 h-8 rounded-full bg-muted text-foreground flex items-center justify-center text-sm font-bold hover:opacity-90 transition-opacity"
              whileHover={{ scale: 1.1, rotate: -20 }}
              whileTap={{ scale: 0.95 }}
            >
              🌐
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden ml-4 p-2 rounded text-accent hover:bg-primary/20 transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </motion.svg>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={isOpen ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <motion.div
            className="pb-4 space-y-2"
            variants={containerVariants}
            initial="hidden"
            animate={isOpen ? "visible" : "hidden"}
          >
            {navItems.map((item) => (
              <motion.div key={item.label} variants={itemVariants}>
                <Link
                  href={item.href}
                  className="block px-3 py-2 rounded text-foreground hover:text-accent hover:bg-primary/20 transition-colors text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </nav>
  )
}
