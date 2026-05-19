import { Link, useRouterState } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { to: '/' as const, label: 'Home' },
  { to: '/the-firm' as const, label: 'The Firm' },
  { to: '/services' as const, label: 'Services' },
  { to: '/careers' as const, label: 'Careers' },
  { to: '/lawbits' as const, label: 'LawBits' },
  { to: '/contact-us' as const, label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouterState()
  const currentPath = router.location.pathname

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [currentPath])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[var(--bg-header)] backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.15)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[72rem] items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link
          to="/"
          className="group flex items-center gap-3 no-underline"
        >
          <div className="flex h-9 w-9 items-center justify-center border border-[var(--gold-dim)] rounded-sm transition-colors duration-300 group-hover:border-[var(--gold)]">
            <span className="font-display text-[var(--gold)] text-lg font-bold leading-none">A</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-[1.1rem] font-semibold text-[var(--text-primary)] leading-tight tracking-wide">
              A & A Attorneys
            </span>
            <span className="text-[0.65rem] tracking-[0.2em] uppercase text-[var(--text-muted)] font-semibold">
              Frontliner Chambers
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = link.to === '/' ? currentPath === '/' : currentPath.startsWith(link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-3 py-2 text-[0.72rem] tracking-[0.15em] uppercase font-semibold no-underline transition-colors duration-300 ${
                  isActive
                    ? 'text-[var(--gold)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-4 bg-[var(--gold)]" />
                )}
              </Link>
            )
          })}
          <div className="ml-3">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex items-center justify-center rounded-sm border border-[var(--gold-dim)] p-2 text-[var(--gold)] transition-colors hover:border-[var(--gold)]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[var(--gold-divider)] bg-[var(--bg)]/98 backdrop-blur-md px-4 pb-6 pt-2 md:hidden">
          {navLinks.map((link) => {
            const isActive = link.to === '/' ? currentPath === '/' : currentPath.startsWith(link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`block py-3 text-[0.8rem] tracking-[0.15em] uppercase font-semibold no-underline border-b border-[var(--gold-divider)] transition-colors duration-300 ${
                  isActive
                    ? 'text-[var(--gold)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      )}
    </header>
  )
}