import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import About from "@/components/about"
import Services from "@/components/services"
import Skills from "@/components/skills"
import Works from "@/components/works"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Works />
      <Contact />
      <Footer />
    </main>
  )
}
