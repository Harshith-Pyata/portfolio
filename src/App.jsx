import { useState, useEffect, useRef, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import LeetCode from './components/LeetCode'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ParticleCanvas from './components/ParticleCanvas'

function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [activeSection, setActiveSection] = useState('home')

  // Cursor glow follow
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Intersection observer for section detection + scroll reveal
  useEffect(() => {
    const sections = document.querySelectorAll('.section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Scroll reveal
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    reveals.forEach((el) => revealObserver.observe(el))
    return () => revealObserver.disconnect()
  }, [])

  return (
    <>
      {/* Subtle grid background */}
      <div className="grid-bg" />

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Cursor glow effect */}
      <div
        className="cursor-glow"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      {/* Particle animation background */}
      <ParticleCanvas />

      {/* Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <LeetCode />
      <Contact />
      <Footer />
    </>
  )
}

export default App
