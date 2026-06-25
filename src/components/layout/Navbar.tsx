import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '/',             label: 'Home' },
  { href: '/systems',      label: 'Systems' },
  { href: '/intelligence', label: 'Intelligence' },
  { href: '/operations',   label: 'Operations' },
  { href: '/about',        label: 'About' },
  { href: '/contact',      label: 'Contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center justify-between px-6 md:px-10
        transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 1L21 6V16L11 21L1 16V6L11 1Z" stroke="#f97316" strokeWidth="1.2" fill="none"/>
            <path d="M11 6L16 8.5V13.5L11 16L6 13.5V8.5L11 6Z" fill="rgba(249,115,22,0.15)" stroke="#f97316" strokeWidth="0.8"/>
            <circle cx="11" cy="11" r="2" fill="#f97316"/>
          </svg>
          <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-chalk group-hover:text-orange transition-colors duration-200">
            Vanta Systems
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              to={href}
              className={`px-4 py-2 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors duration-150
                ${pathname === href ? 'text-orange' : 'text-muted hover:text-chalk'}`}
            >
              {label}
              {pathname === href && (
                <motion.span
                  layoutId="nav-dot"
                  className="block h-px bg-orange mt-0.5"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="text-[10px] font-medium tracking-[0.18em] uppercase px-4 py-2.5 border border-orange/50 text-orange
              hover:bg-orange/5 hover:border-orange transition-all duration-200"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-px w-5 bg-chalk transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block h-px w-5 bg-chalk transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-5 bg-chalk transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[68px] left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-b border-border p-6"
          >
            {links.map(({ href, label }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  to={href}
                  className={`block py-3 text-sm font-medium tracking-[0.12em] uppercase border-b border-border/40
                    ${pathname === href ? 'text-orange' : 'text-muted'}`}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
