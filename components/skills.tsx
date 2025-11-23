"use client"

import { motion } from "framer-motion"
import { Figma, Palette, Pen, Code2, Box, Layout } from "lucide-react"

export default function Skills() {
  const skillCategories = [
    { name: "Figma", icon: Figma },
    { name: "Adobe XD", icon: Palette },
    { name: "Illustrator", icon: Pen },
    { name: "UI/UX Design", icon: Layout },
    { name: "JavaScript", icon: Code2 },
    { name: "CSS", icon: Box },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <section id="skills" className="py-20 lg:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-center text-foreground mb-16">
          About <span className="text-accent">Me</span>
        </h2>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((skill, index) => {
            const IconComponent = skill.icon
            return (
              <motion.div
                key={index}
                className="flex flex-col items-center justify-center p-6 bg-primary rounded-lg border border-border hover:border-accent transition-colors group cursor-pointer"
                variants={cardVariants}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <motion.div
                  className="mb-3 text-accent"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <IconComponent size={32} strokeWidth={1.5} />
                </motion.div>
                <p className="text-sm font-semibold text-foreground text-center group-hover:text-accent transition-colors">
                  {skill.name}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
