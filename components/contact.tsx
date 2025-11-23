// "use client"

// import type React from "react"

// import { useState } from "react"
// import { motion } from "framer-motion"
// import { Mail, MapPin, Phone, Send } from "lucide-react"

// export default function Contact() {
//   const contacts = [
//     { icon: Mail, label: "Email", value: "abukamsulum01@gmail.com", href: "mailto:abukamsulum01.com" },
//     { icon: MapPin, label: "Location", value: "Nig - Lagos", href: "#" },
//     { icon: Phone, label: "Phone", value: "+234 8146704074", href: "tel:08146704074" },
//   ]

//   const [formData, setFormData] = useState({ name: "", email: "", message: "" })
//   const [submitted, setSubmitted] = useState(false)

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     console.log("Form submitted:", formData)
//     setSubmitted(true)
//     setFormData({ name: "", email: "", message: "" })
//     setTimeout(() => setSubmitted(false), 3000)
//   }

//   return (
//     <section id="contact" className="py-20 lg:py-32 bg-card/50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.h2
//           className="text-4xl lg:text-5xl font-bold text-center text-foreground mb-16"
//           initial={{ opacity: 0, y: -20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//         >
//           Contact <span className="text-accent">ME</span>
//         </motion.h2>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           <motion.div
//             className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:col-span-1"
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//           >
//             {contacts.map((contact, index) => {
//               const IconComponent = contact.icon
//               return (
//                 <motion.div
//                   key={index}
//                   className="flex flex-col items-center text-center space-y-4"
//                   whileHover={{ scale: 1.05 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   <motion.div className="text-accent" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
//                     <IconComponent size={48} strokeWidth={1.5} />
//                   </motion.div>
//                   <div>
//                     <p className="text-sm text-muted-foreground uppercase font-semibold">{contact.label}</p>
//                     <a
//                       href={contact.href}
//                       className="text-lg font-semibold text-foreground hover:text-accent transition-colors"
//                     >
//                       {contact.value}
//                     </a>
//                   </div>
//                 </motion.div>
//               )
//             })}
//           </motion.div>

//           <motion.div
//             className="lg:col-span-1"
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//           >
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 bg-primary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
//                   placeholder="Your name"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 bg-primary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
//                   placeholder="your.email@example.com"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   required
//                   rows={5}
//                   className="w-full px-4 py-3 bg-primary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
//                   placeholder="Your message here..."
//                 />
//               </div>

//               <motion.button
//                 type="submit"
//                 className="w-full bg-accent text-primary font-semibold py-3 rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <Send size={20} />
//                 Send Message
//               </motion.button>

//               {submitted && (
//                 <motion.div
//                   className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center"
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -10 }}
//                 >
//                   Message sent successfully! I'll get back to you soon.
//                 </motion.div>
//               )}
//             </form>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }


"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, Phone, Send } from "lucide-react"

export default function Contact() {
  const contacts = [
    { icon: Mail, label: "Email", value: "abukamsulum01@gmail.com", href: "mailto:abukamsulum01.com" },
    { icon: MapPin, label: "Location", value: "Nig - Lagos", href: "#" },
    { icon: Phone, label: "Phone", value: "+234 8146704074", href: "tel:08146704074" },
  ]

  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 lg:py-32 bg-card/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center text-foreground mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contact <span className="text-accent">ME</span>
        </motion.h2>

        {/* Contact Form */}
        <motion.div
          className="w-full mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-primary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-primary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-primary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Your message here..."
              />
            </div>

            <motion.button
              type="submit"
              className="w-full bg-accent text-primary font-semibold py-3 rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send size={20} />
              Send Message
            </motion.button>

            {submitted && (
              <motion.div
                className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {contacts.map((contact, index) => {
            const IconComponent = contact.icon
            return (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div className="text-accent">
                  <IconComponent size={32} strokeWidth={1.5} />
                </div>
                <p className="text-sm text-muted-foreground uppercase font-semibold">{contact.label}</p>
                <a
                  href={contact.href}
                  className="text-base font-semibold text-foreground hover:text-accent transition-colors"
                >
                  {contact.value}
                </a>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
