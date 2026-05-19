import { Link } from '@tanstack/react-router'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--gold-divider)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[72rem] px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center border border-[var(--gold-dim)] rounded-sm">
                <span className="font-display text-[var(--gold)] text-base font-bold leading-none">A</span>
              </div>
              <div>
                <p className="font-display text-[1rem] font-semibold text-[var(--text-primary)] leading-tight tracking-wide">A & A Attorneys</p>
                <p className="text-[0.6rem] tracking-[0.2em] uppercase text-[var(--text-muted)] font-semibold">Frontliner Chambers</p>
              </div>
            </div>
            <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7] max-w-xs">
              Simplifying legal complexities. A commercial and dispute resolution firm committed to excellence, fairness, and honest communication.
            </p>
          </div>

          <div>
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.3em] uppercase font-semibold mb-5">Navigation</p>
            <div className="flex flex-col gap-2">
              {[
                { to: '/' as const, label: 'Home' },
                { to: '/the-firm' as const, label: 'The Firm' },
                { to: '/services' as const, label: 'Services' },
                { to: '/careers' as const, label: 'Careers' },
                { to: '/lawbits' as const, label: 'LawBits' },
                { to: '/contact-us' as const, label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-[0.875rem] text-[var(--text-secondary)] no-underline transition-colors duration-300 hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.3em] uppercase font-semibold mb-5">Contact</p>
            <div className="flex flex-col gap-3">
              <a href="tel:+23480224222441" className="flex items-center gap-3 text-[var(--text-secondary)] text-[0.875rem] no-underline transition-colors duration-300 hover:text-[var(--text-primary)]">
                <Phone className="w-4 h-4 shrink-0 opacity-50" />
                <span>+234 802 242 2441</span>
              </a>
              <a href="mailto:info@aandaattorneys.net" className="flex items-center gap-3 text-[var(--text-secondary)] text-[0.875rem] no-underline transition-colors duration-300 hover:text-[var(--text-primary)]">
                <Mail className="w-4 h-4 shrink-0 opacity-50" />
                <span>info@aandaattorneys.net</span>
              </a>
              <div className="flex items-start gap-3 text-[var(--text-secondary)] text-[0.875rem]">
                <MapPin className="w-4 h-4 shrink-0 opacity-50 mt-0.5" />
                <span>6, Oba Oyewusi Street, off Osuntokun Avenue, old Bodija Estate, Ibadan, Oyo State, Nigeria</span>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <span className="w-5 h-px bg-[var(--gold-dim)]" />
              <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[var(--text-faint)] font-semibold">Also in Lagos & Abuja</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--gold-divider)] flex flex-col items-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[var(--text-dim)] text-xs tracking-[0.2em] uppercase font-semibold mb-4">
            <span>The Law Comes First</span>
            <span className="text-[var(--text-dimmer)]">&#9670;</span>
            <span>Honest Communication</span>
            <span className="text-[var(--text-dimmer)]">&#9670;</span>
            <span>Committed to Excellence</span>
          </div>
          <p className="text-[var(--text-dim)] text-xs tracking-wide">
            &copy; {year} A & A Attorneys (Frontliner Chambers). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}