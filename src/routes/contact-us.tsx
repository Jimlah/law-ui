import { createFileRoute } from '@tanstack/react-router'
import { Phone, Mail, MapPin, Clock, ArrowRight, Lock } from 'lucide-react'
import { useAbyssReveal } from '../hooks/useAbyssReveal'

export const Route = createFileRoute('/contact-us')({
  head: () => ({
    meta: [
      { title: 'Contact Us — A & A Attorneys | Frontliner Chambers' },
      { name: 'description', content: 'Contact A & A Attorneys (Frontliner Chambers). Offices in Ibadan, Lagos, and Abuja. Every consultation is protected by attorney-client privilege.' },
    ],
  }),
  component: ContactPage,
})

const offices = [
  {
    city: 'Ibadan (HQ)',
    address: '6, Oba Oyewusi Street, off Osuntokun Avenue, old Bodija Estate, Ibadan, Oyo State, Nigeria',
    phone: '+234 802 242 2441',
    email: 'info@aandaattorneys.net',
  },
  {
    city: 'Lagos',
    address: 'Lekki-Epe Expressway, Rosewood Legal, Bakky Plaza, 5th Floor (beside Agungi Ajiran Road), Ibeju Lekki, Lagos State, Nigeria',
    phone: '+234 814 187 0446',
    email: 'aandaattorneyslp@gmail.com',
  },
  {
    city: 'Abuja',
    address: 'Oyo State House, Ralph Sodeinde Street, 1st Floor, Central Business District, Abuja, Nigeria',
    phone: '+234 802 242 2441',
    email: 'info@aandaattorneys.net',
  },
]

function ContactPage() {
  useAbyssReveal()

  return (
    <main className="abyss-root">
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(201,164,92,0.07)_0%,transparent_55%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-[var(--bg)] via-[var(--bg-80)] to-transparent" />
        </div>
        <div className="absolute top-[20%] right-[15%] w-28 h-28 border border-[rgba(184,115,51,0.07)] animate-float-slow opacity-30" />
        <div className="relative z-10 text-center max-w-[64rem] mx-auto">
          <span className="inline-flex items-center gap-2 text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase font-semibold mb-6">
            <span className="w-6 h-px bg-[var(--gold)]/40" />
            Get In Touch
            <span className="w-6 h-px bg-[var(--gold)]/40" />
          </span>
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold text-[var(--text-primary)] leading-[0.95] mb-6">Contact Us</h1>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-[1.7]">
            Every consultation is protected by attorney-client privilege. Reach out with complete confidence.
          </p>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[56rem] mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Confidential Inquiry</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Sealed Communication</h2>
            <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-xl mx-auto leading-[1.7]">Describe your matter and we will respond with a preliminary assessment within 24 hours.</p>
          </div>

          <div className="vault-drawer p-8 sm:p-14 rounded-sm relative abyss-reveal">
            <div className="absolute top-6 right-6"><Lock className="w-5 h-5 text-[var(--gold)] opacity-20" /></div>

            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Full Name</label>
                  <input type="text" className="abyss-input" placeholder="Your Name" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Email Address</label>
                  <input type="email" className="abyss-input" placeholder="you@example.com" required />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Phone Number</label>
                  <input type="tel" className="abyss-input" placeholder="+234 xxx xxx xxxx" />
                </div>
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Practice Area</label>
                  <select className="abyss-input bg-transparent" defaultValue="" required>
                    <option value="" disabled>Select practice area</option>
                    <option value="corporate">Corporate Commercial Practice</option>
                    <option value="litigation">Litigation & ADR</option>
                    <option value="energy">Energy & Environmental Law</option>
                    <option value="taxation">Taxation</option>
                    <option value="crisis">Crisis Management</option>
                    <option value="consultancy">Legal Consultancy</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Matter Description</label>
                <textarea rows={5} className="abyss-input resize-none" placeholder="Describe your matter in strictest confidence..." required />
              </div>

              <div className="pt-4">
                <button type="submit" className="abyss-seal-btn group w-full sm:w-auto px-14 py-5 text-[0.8rem] tracking-[0.2em] uppercase font-semibold flex items-center justify-center gap-3">
                  <span className="relative z-10">Seal & Transmit</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Our Offices</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Find Us</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {offices.map((office, i) => (
              <div key={office.city} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <h3 className="font-display text-[1.6rem] font-semibold text-[var(--gold)] mb-5">{office.city}</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-[var(--text-muted)] text-sm">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[var(--gold)] opacity-50" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--text-muted)] text-sm">
                    <Phone className="w-4 h-4 shrink-0 text-[var(--gold)] opacity-50" />
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="no-underline text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">{office.phone}</a>
                  </div>
                  <div className="flex items-center gap-3 text-[var(--text-muted)] text-sm">
                    <Mail className="w-4 h-4 shrink-0 text-[var(--gold)] opacity-50" />
                    <a href={`mailto:${office.email}`} className="no-underline text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors break-all">{office.email}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 px-4 border-t border-[var(--gold-border)]">
        <div className="max-w-[56rem] mx-auto">
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="vault-drawer p-6 rounded-sm text-center">
              <Phone className="w-6 h-6 text-[var(--gold)] mx-auto mb-3 opacity-70" />
              <p className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.2em] font-semibold mb-2">Call Us</p>
              <a href="tel:+23480224222441" className="text-[var(--text-primary)] text-[0.9375rem] font-semibold no-underline hover:text-[var(--gold)] transition-colors">+234 802 242 2441</a>
              <br />
              <a href="tel:+2348141870446" className="text-[var(--text-primary)] text-[0.9375rem] font-semibold no-underline hover:text-[var(--gold)] transition-colors">+234 814 187 0446</a>
            </div>
            <div className="vault-drawer p-6 rounded-sm text-center">
              <Mail className="w-6 h-6 text-[var(--gold)] mx-auto mb-3 opacity-70" />
              <p className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.2em] font-semibold mb-2">Email Us</p>
              <a href="mailto:info@aandaattorneys.net" className="text-[var(--text-primary)] text-[0.9375rem] font-semibold no-underline hover:text-[var(--gold)] transition-colors">info@aandaattorneys.net</a>
            </div>
            <div className="vault-drawer p-6 rounded-sm text-center">
              <Clock className="w-6 h-6 text-[var(--gold)] mx-auto mb-3 opacity-70" />
              <p className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.2em] font-semibold mb-2">Office Hours</p>
              <p className="text-[var(--text-primary)] text-[0.9375rem]">Mon — Fri: 8AM — 6PM</p>
              <p className="text-[var(--text-secondary)] text-[0.8rem]">Sat: By appointment only</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}