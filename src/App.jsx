import Hero from "@/sections/Hero"
import About from "./sections/About"
import Projects from "./sections/Projects"
import Experience from "./sections/Experience"
import Testimonials from "./sections/Testimonials"
import Contac from "./sections/Contac"
import Navbar from "./layout/Navbar"
import Footer from "./layout/Footer"

function App() {

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />

        <Testimonials />
        <Contac />
      </main>
      <Footer />
    </div>
  )
}

export default App
