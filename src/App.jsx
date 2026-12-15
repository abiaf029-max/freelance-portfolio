import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Process from './components/Process.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [topic, setTopic] = useState('')
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onDiscuss={setTopic} />
        <Projects />
        <Skills />
        <Process />
        <Contact topic={topic} />
      </main>
      <Footer />
    </>
  )
}
