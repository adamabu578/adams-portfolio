// "use client"

// import { motion } from "framer-motion"

// export default function About() {
//   const shapeVariants = {
//     initial: { opacity: 0, scale: 0 },
//     animate: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.6 },
//     },
//   }

//   const floatingAnimation = {
//     animate: {
//       y: [0, -30, 0],
//       transition: {
//         duration: 4,
//         repeat: Number.POSITIVE_INFINITY,
//         ease: "easeInOut",
//       },
//     },
//   }

//   return (
//     <section id="about" className="py-20 lg:py-32 bg-card/50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.h2
//           className="text-4xl lg:text-5xl font-bold text-foreground mb-12"
//           initial={{ opacity: 0, y: -20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           About <span className="text-accent">Me</span>
//         </motion.h2>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* Text Content */}
//           <motion.div
//             className="space-y-4 text-muted-foreground leading-relaxed text-base lg:text-lg"
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           >
//             <p>
//               Passionate about graphic design and frontend development, I combine creativity and technical skills to
//               create impactful digital experiences. With a keen eye for aesthetics and a deep understanding of
//               user-centered design, my approach allows me to design captivating visuals and provide an optimal user
//               experience.
//             </p>
//             <p>
//               Continuously seeking high-quality graphic design and web experiences, I create aesthetic, intuitive, &
//               responsive user interfaces. My user-centered approach allows me to design captivating visuals and provide
//               an optimal user experience. Continuously seeking the latest trends, I enjoy taking on new challenges and
//               collaborating with clients to bring their ideas to life through high-quality graphic design and web
//               experiences.
//             </p>
//           </motion.div>

//           {/* Decorative Shapes */}
//           <div className="relative h-80 lg:h-96">
//             {/* Golden Pill Shape */}
//             <motion.div
//               className="absolute top-0 right-0 w-20 h-40 bg-accent rounded-full opacity-80"
//               variants={shapeVariants}
//               initial="initial"
//               whileInView="animate"
//               viewport={{ once: true }}
//               transition={{ delay: 0 }}
//               animate={floatingAnimation.animate}
//             ></motion.div>
//             {/* White Circle */}
//             <motion.div
//               className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full opacity-60"
//               variants={shapeVariants}
//               initial="initial"
//               whileInView="animate"
//               viewport={{ once: true }}
//               transition={{ delay: 0.1 }}
//               animate={floatingAnimation.animate}
//             ></motion.div>
//             {/* Accent Pill Shape */}
//             <motion.div
//               className="absolute bottom-0 right-20 w-24 h-44 border-2 border-accent rounded-full opacity-50"
//               variants={shapeVariants}
//               initial="initial"
//               whileInView="animate"
//               viewport={{ once: true }}
//               transition={{ delay: 0.2 }}
//               animate={floatingAnimation.animate}
//             ></motion.div>
//             {/* Another White Circle */}
//             <motion.div
//               className="absolute bottom-20 left-0 w-28 h-28 bg-white rounded-full opacity-50"
//               variants={shapeVariants}
//               initial="initial"
//               whileInView="animate"
//               viewport={{ once: true }}
//               transition={{ delay: 0.3 }}
//               animate={floatingAnimation.animate}
//             ></motion.div>
//             {/* Accent Triangle hint */}
//             <motion.div
//               className="absolute bottom-10 right-10 w-0 h-0 border-l-12 border-r-12 border-b-20 border-l-transparent border-r-transparent border-b-accent opacity-40"
//               variants={shapeVariants}
//               initial="initial"
//               whileInView="animate"
//               viewport={{ once: true }}
//               transition={{ delay: 0.4 }}
//             ></motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }



"use client"

import { motion } from "framer-motion"
import { Star, CircleDot, Square, Diamond, Triangle } from "lucide-react"

export default function About() {
  const shapeVariants = {
    initial: { opacity: 0, scale: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  const floatingAnimation = {
    animate: {
      y: [0, -30, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  }

  return (
    <section id="about" className="py-20 lg:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-foreground mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About <span className="text-accent">Me</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="space-y-4 text-muted-foreground leading-relaxed text-base lg:text-lg"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p>
              Passionate about graphic design and frontend development, I combine
              creativity and technical skills to create impactful digital experiences.
              With a keen eye for aesthetics and a deep understanding of user-centered
              design, my approach allows me to design captivating visuals and provide
              an optimal user experience.
            </p>

            <p>
              Continuously seeking high-quality graphic design and web experiences,
              I create aesthetic, intuitive, and responsive user interfaces. My
              user-centered approach helps me collaborate with clients and bring
              their ideas to life through clean, modern, and functional designs.
            </p>
          </motion.div>

          {/* Decorative Icons */}
          <div className="relative h-80 lg:h-96">

            {/* Star */}
            <motion.div
              className="absolute top-0 right-0 text-accent"
              variants={shapeVariants}
              initial="initial"
              whileInView="animate"
              // animate={floatingAnimation.animate}
            >
              <Star className="w-20 h-20 opacity-80" />
            </motion.div>

            {/* Circle */}
            <motion.div
              className="absolute top-20 left-10 text-white"
              variants={shapeVariants}
              initial="initial"
              whileInView="animate"
              transition={{ delay: 0.1 }}
              // animate={floatingAnimation.animate}
            >
              <CircleDot className="w-24 h-24 opacity-60" />
            </motion.div>

            {/* Diamond */}
            <motion.div
              className="absolute bottom-0 right-20 text-accent"
              variants={shapeVariants}
              initial="initial"
              whileInView="animate"
              transition={{ delay: 0.2 }}
              // animate={floatingAnimation.animate}
            >
              <Diamond className="w-24 h-24 opacity-50" />
            </motion.div>

            {/* Square */}
            <motion.div
              className="absolute bottom-20 left-0 text-white"
              variants={shapeVariants}
              initial="initial"
              whileInView="animate"
              transition={{ delay: 0.3 }}
              // animate={floatingAnimation.animate}
            >
              <Square className="w-20 h-20 opacity-50" />
            </motion.div>

            {/* Triangle */}
            <motion.div
              className="absolute bottom-10 right-10 text-accent"
              variants={shapeVariants}
              initial="initial"
              whileInView="animate"
              transition={{ delay: 0.4 }}
            >
              <Triangle className="w-16 h-16 opacity-40" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
