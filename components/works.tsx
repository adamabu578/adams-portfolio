// "use client"

// import { motion } from "framer-motion"
// import { ExternalLink } from "lucide-react"

// export default function Works() {
//   const projects = [
//     { title: "Desert", image: "🏜️", liveLink: "https://desert-project.com" },
//     { title: "Login", image: "🔐", liveLink: "https://login-app.com" },
//     { title: "Next", image: "▶️", liveLink: "https://next-project.com" },
//     { title: "Magazine", image: "📰", liveLink: "https://magazine-site.com" },
//     { title: "Merger", image: "🤝", liveLink: "https://merger-platform.com" },
//     { title: "Logo", image: "✨", liveLink: "https://logo-design.com" },
//   ]

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       },
//     },
//   }

//   const projectVariants = {
//     hidden: { opacity: 0, scale: 0.8 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.5 },
//     },
//   }

//   return (
//     <section id="work" className="py-20 lg:py-32 bg-primary">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.h2
//           className="text-4xl lg:text-5xl font-bold text-center text-foreground mb-16"
//           initial={{ opacity: 0, y: -20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           My <span className="text-accent">WORK</span>
//         </motion.h2>

//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//         >
//           {projects.map((project, index) => (
//             <motion.a
//               key={index}
//               href={project.liveLink}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="relative group overflow-hidden rounded-lg h-48 sm:h-56 cursor-pointer block"
//               variants={projectVariants}
//               whileHover={{ scale: 1.05, transition: { duration: 0.3, ease: "easeOut" } }}
//             >
//               <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-card to-primary/40 flex items-center justify-center">
//                 <motion.div
//                   className="text-6xl"
//                   animate={{ rotate: [0, 10, -10, 0] }}
//                   transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
//                 >
//                   {project.image}
//                 </motion.div>
//               </div>

//               <motion.div
//                 className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end"
//                 initial={{ opacity: 0 }}
//                 whileHover={{ opacity: 1 }}
//               >
//                 <motion.div
//                   className="p-6 w-full"
//                   initial={{ y: 20, opacity: 0 }}
//                   whileHover={{ y: 0, opacity: 1 }}
//                   transition={{ duration: 0.3 }}
//                 >
//                   <div className="flex items-center justify-between mb-2">
//                     <h3 className="text-lg font-bold text-accent">{project.title}</h3>
//                     <motion.button
//                       onClick={(e) => {
//                         e.preventDefault()
//                         window.open(project.liveLink, "_blank")
//                       }}
//                       className="bg-accent text-primary p-2 rounded-full hover:bg-accent/90 transition-colors"
//                       whileHover={{ scale: 1.1 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       <ExternalLink size={18} />
//                     </motion.button>
//                   </div>
//                   <p className="text-xs text-accent/80 break-all font-mono">{project.liveLink}</p>
//                   <p className="text-sm text-gray-300 mt-2">Click to visit →</p>
//                 </motion.div>
//               </motion.div>

//               <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent transition-all duration-300 rounded-lg"></div>
//             </motion.a>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   )
// }


"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"

export default function Works() {
  const projects = [
    { title: "Desert", image: "/projects/desert.jpg", liveLink: "https://desert-project.com" },
    { title: "Login", image: "/projects/login.jpg", liveLink: "https://login-app.com" },
    { title: "Next", image: "/projects/next.jpg", liveLink: "https://next-project.com" },
    { title: "Magazine", image: "/projects/magazine.jpg", liveLink: "https://magazine-site.com" },
    { title: "Merger", image: "/projects/merger.jpg", liveLink: "https://merger-platform.com" },
    { title: "Logo", image: "/projects/logo.jpg", liveLink: "https://logo-design.com" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const projectVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="work" className="py-20 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center text-foreground mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          My <span className="text-accent">WORK</span>
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group overflow-hidden rounded-lg h-48 sm:h-56 cursor-pointer block"
              variants={projectVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.3, ease: 'easeOut' } }}
            >
              {/* Actual IMAGE replacing emoji */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.div
                  className="p-6 w-full"
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-accent">{project.title}</h3>

                    {/* External button */}
                    <motion.button
                      onClick={(e) => {
                        e.preventDefault()
                        window.open(project.liveLink, "_blank")
                      }}
                      className="bg-accent text-primary p-2 rounded-full hover:bg-accent/90 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={18} />
                    </motion.button>
                  </div>

                  {/* URL is now CLEARLY visible */}
                  <p className="text-xs text-accent font-mono break-all underline">
                    {project.liveLink}
                  </p>

                  <p className="text-sm text-gray-300 mt-2">Click to visit →</p>
                </motion.div>
              </motion.div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent transition-all duration-300 rounded-lg"></div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
