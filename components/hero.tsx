"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: [0.42, 0, 0.58, 1],
      },
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center bg-primary pt-20 lg:pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* LEFT CONTENT */}
          <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div className="space-y-2" variants={itemVariants}>
              <p className="text-muted-foreground text-base sm:text-lg">Hello, My name is</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">ADAMU ABU,</h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
                I'm a Graphic designer & <span className="text-accent">Frontend</span>
              </h2>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">developer.</h2>
            </motion.div>

            {/* BUTTONS */}
            <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-accent text-primary hover:bg-accent/90 font-semibold text-base px-8 py-6 w-full sm:w-auto">
                  Download CV
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-2 border-accent text-accent hover:bg-accent/10 font-semibold text-base px-8 py-6 bg-transparent w-full sm:w-auto"
                >
                  ✈️ Let's talk
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE SECTION */}
          <motion.div className="flex justify-center lg:justify-end" variants={floatingVariants} animate="animate">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">

              {/* OUTER ROTATING BORDER */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              />

              {/* INNER CIRCLE WITH IMAGE */}
              <motion.div
                className="absolute inset-8 rounded-full border-2 border-accent/30 bg-gradient-to-br from-accent/30 to-accent/10 overflow-hidden"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <motion.img
                  src="/assets/abu.jpg"  // <-- put your image in /public
                  alt="Adamu Abu"
                  className="w-full h-full object-cover"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                />
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
