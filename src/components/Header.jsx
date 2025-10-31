import React from 'react'

const NavLink = ({ children, href = '#' }) => (
  <a href={href} className="nav-link">
    {children}
  </a>
)

export default function Header({ dark, setDark }) {
  return (
    <header className="site-header backdrop-blur sticky top-0 z-50 bg-white/60 dark:bg-gray-900/60 border-b border-transparent dark:border-transparent transition-shadow">
      <div className="container mx-auto flex items-center justify-between px-6 md:px-8 lg:px-16" style={{height: 'var(--header-height)'}}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg flex items-center justify-center shadow-md" style={{background: 'linear-gradient(135deg,#4f46e5,#06b6d4)'}}>
              <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <rect x="2" y="2" width="44" height="44" rx="10" fill="white" opacity="0.06" />
                {/* stylized AD monogram */}
                <path d="M12 32V18c0-3 3-5 6-5h6" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M30 32v-8c0-3-3-5-6-5h-6" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
              </svg>
            </div>

            <div className="leading-tight">
              <div className="brand-title text-lg font-extrabold tracking-tight text-gray-900 dark:text-gray-100">AppDost</div>
              <div className="brand-subtitle text-xs text-gray-500 dark:text-gray-400">Innovative Product Builders</div>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-2">
          <NavLink href="#services">Services</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#opensource">Open Source</NavLink>
          <NavLink href="#contact">Contact</NavLink>
          <button onClick={() => setDark(!dark)} className="ml-3 btn btn-ghost" aria-pressed={dark}>
            {dark ? 'Light' : 'Dark'}
          </button>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setDark(!dark)} className="px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800">
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  )
}
