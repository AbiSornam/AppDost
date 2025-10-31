import React, { useEffect } from 'react'

export default function Hero() {
  useEffect(() => {
    const onScroll = () => {
      const el = document.querySelectorAll('[data-parallax]')
      el.forEach((node) => {
        const speed = parseFloat(node.getAttribute('data-parallax') || '0.3')
        const y = window.scrollY * speed
        node.style.transform = `translateY(${y}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative h-[72vh] md:h-[68vh] lg:h-[64vh] flex items-center" aria-label="Hero">
      {/* ensure hero doesn't cover subsequent content and allow good spacing */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 w-[120%] h-full bg-gradient-to-r from-indigo-400 via-emerald-300 to-pink-300 opacity-30 dark:opacity-20 transform-gpu rotate-3" data-parallax="0.06"></div>
        <svg className="absolute right-0 top-10 opacity-30 dark:opacity-20" width="380" height="380" viewBox="0 0 380 380" fill="none">
          <circle cx="190" cy="190" r="180" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
        </svg>
      </div>

  <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 pt-[72px] md:pt-[72px] lg:pt-[72px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">We bring ideas to life — beautifully and reliably.</h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl">AppDost is an end-to-end product studio crafting web & mobile experiences, cloud platforms, and secure systems with a people-first approach.</p>
            <div className="flex gap-4">
              <a href="#contact" className="btn btn-primary">Start a Project</a>
              <a href="#projects" className="btn btn-secondary">See Featured Work</a>
            </div>
            <div className="flex gap-6 mt-6 text-sm text-gray-500 dark:text-gray-400">
              <div>
                <div className="text-2xl font-semibold">15+</div>
                <div className="mt-1">Projects Delivered</div>
              </div>
              <div>
                <div className="text-2xl font-semibold">10+</div>
                <div className="mt-1">Web Projects</div>
              </div>
              <div>
                <div className="text-2xl font-semibold">4+</div>
                <div className="mt-1">Android Apps</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 p-6 transform hover:scale-[1.01] transition">
              {/* Replaced photo with handcrafted inline SVG illustration */}
              <div className="w-full h-64 rounded-xl flex items-center justify-center bg-gradient-to-tr from-rose-50 to-amber-50 dark:from-gray-800 dark:to-gray-700">
                <svg width="340" height="200" viewBox="0 0 340 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Handcrafted illustration">
                  <rect x="6" y="6" width="328" height="188" rx="18" fill="url(#g)" stroke="rgba(0,0,0,0.06)" />
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  {/* hand-drawn style shapes */}
                  <path d="M40 140 C90 100, 150 160, 200 120" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.95" />
                  <circle cx="88" cy="82" r="16" fill="#06b6d4" opacity="0.95" />
                  <rect x="220" y="40" width="74" height="34" rx="6" fill="#f97316" opacity="0.95" />
                  <g transform="translate(40,30)">
                    <rect x="0" y="0" width="120" height="70" rx="10" fill="#1f2937" opacity="0.06" />
                    <rect x="8" y="10" width="104" height="8" rx="4" fill="#111827" opacity="0.08" />
                  </g>
                </svg>
              </div>
              <div className="mt-4">
                <div className="text-sm text-indigo-500 uppercase tracking-wide">Featured</div>
                <div className="mt-2 font-semibold text-lg">BEU Mate — AI-Powered Educational Platform</div>
                <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">An adaptive learning product with real-time recommendations and analytics.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
