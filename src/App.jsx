import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Process from './components/Process'
import Projects from './components/Projects'
import OpenSource from './components/OpenSource'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Robot from './components/Robot'

export default function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!els || els.length === 0) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('active')
        }
      })
    }, { threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 transition-colors duration-500">
      <Header dark={dark} setDark={setDark} />
      <main className="relative overflow-x-hidden">
        <Hero />
        {/* Removed negative margin that caused overlap; add top margin for spacing */}
        <section className="container mx-auto px-6 md:px-8 lg:px-16 mt-12">
          <div className="space-y-12 p-6 lg:p-10 rounded-2xl section-variant-1">
            <Services />
            <About />
            <Process />
            <Projects />
            <OpenSource />
            <Contact />
          </div>
        </section>
      </main>
      <Footer />
      <Robot />
    </div>
  )
}
