"use client"

import { motion } from "framer-motion"
import { Brush, Laptop, Pencil, Wrench } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: <Brush className="w-12 h-12 text-accent" />,
      title: "Creative graphic design",
      items: [
        "Visual identity & logo",
        "Branding & guidelines",
        "Printed materials design",
        "Custom illustrations & infographics",
      ],
    },
    {
      icon: <Laptop className="w-12 h-12 text-accent" />,
      title: "Interactive frontend development",
      items: [
        "Creation of responsive websites",
        "HTML, CSS & JavaScript",
        "Figma to code conversion",
        "Website performance & accessibility",
      ],
    },
    {
      icon: <Pencil className="w-12 h-12 text-accent" />,
      title: "User experience (UX) design",
      items: [
        "User research & wireframes",
        "Creation of efficient UI workflows",
        "User testing & iterations",
        "Improve overall experience",
      ],
    },
    {
      icon: <Wrench className="w-12 h-12 text-accent" />,
      title: "Maintenance and technical support",
      items: [
        "Website updates",
        "Website performance tracking",
        "Technical issue resolution",
        "Bug fixing",
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="services" className="py-20 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center text-foreground mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My <span className="text-accent">Services</span>
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-card border border-border rounded-lg p-8 hover:border-accent transition-all duration-300 group"
            >
              <motion.div
                className="mb-6 group-hover:scale-110 transition-transform"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {service.icon}
              </motion.div>

              <h3 className="text-lg font-bold text-foreground mb-4">
                {service.title}
              </h3>

              <ul className="space-y-2">
                {service.items.map((item, idx) => (
                  <motion.li
                    key={idx}
                    className="text-sm text-muted-foreground flex items-start gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 + 0.3 }}
                  >
                    <span className="text-accent mt-1">▸</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
