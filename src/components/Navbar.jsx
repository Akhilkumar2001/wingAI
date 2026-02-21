import React, { useState, useEffect } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { useAuth } from '../hooks/useAuth'
import { ROUTES } from '../constants/routes'

const navLinks = [
  { label: 'Features', to: 'features' },
  { label: 'How It Works', to: 'how-it-works' },
  { label: 'Pricing', to: 'pricing' },
  { label: 'Testimonials', to: 'testimonials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { isAuthenticated, user } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-dark/80 backdrop-blur-xl border-b border-white/5 shadow-xl shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <RouterLink to={ROUTES.HOME} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Wing<span className="gradient-text">AI</span>
            </span>
          </RouterLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.to}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-80}
                duration={600}
                className="px-4 py-2 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-white/5 cursor-pointer transition-all duration-200 font-medium"
              >
                {link.label}
              </ScrollLink>
            ))}
          </nav>

          {/* Desktop CTA — Auth-aware */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-slate-400">
                  Hey, {user?.name?.split(' ')[0]}
                </span>
                <RouterLink
                  to={ROUTES.DASHBOARD}
                  className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 transition-all duration-200 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105"
                >
                  Dashboard
                </RouterLink>
              </>
            ) : (
              <>
                <RouterLink
                  to={ROUTES.LOGIN}
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
                >
                  Log in
                </RouterLink>
                <RouterLink
                  to={ROUTES.REGISTER}
                  className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 transition-all duration-200 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105"
                >
                  Get WingAI Free
                </RouterLink>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-brand-dark/95 backdrop-blur-xl border-b border-white/5"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={600}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer transition-all"
                >
                  {link.label}
                </ScrollLink>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                {isAuthenticated ? (
                  <RouterLink
                    to={ROUTES.DASHBOARD}
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-3 text-sm font-semibold text-center text-white rounded-lg bg-gradient-to-r from-purple-600 to-blue-500"
                  >
                    Dashboard
                  </RouterLink>
                ) : (
                  <>
                    <RouterLink
                      to={ROUTES.LOGIN}
                      onClick={() => setMenuOpen(false)}
                      className="px-4 py-3 text-sm font-medium text-center text-slate-300 hover:text-white border border-white/10 rounded-lg hover:bg-white/5 transition-all"
                    >
                      Log in
                    </RouterLink>
                    <RouterLink
                      to={ROUTES.REGISTER}
                      onClick={() => setMenuOpen(false)}
                      className="px-4 py-3 text-sm font-semibold text-center text-white rounded-lg bg-gradient-to-r from-purple-600 to-blue-500"
                    >
                      Get WingAI Free
                    </RouterLink>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
