import { createFileRoute } from '@tanstack/react-router'
import { Briefcase, ArrowRight, Users, MapPin } from 'lucide-react'
import { useAbyssReveal } from '../hooks/useAbyssReveal'

export const Route = createFileRoute('/careers')({
  head: () => ({
    meta: [
      { title: 'Careers — A & A Attorneys | Frontliner Chambers' },
      { name: 'description', content: 'Join A & A Attorneys (Frontliner Chambers). We are always looking for talented legal professionals who share our commitment to excellence, fairness, and honest communication.' },
    ],
  }),
  component: CareersPage,
})

const openings = [
  { title: 'Associate — Litigation', location: 'Ibadan', type: 'Full-time', desc: 'Seeking a driven litigator with 2-5 years of experience in commercial disputes, election petitions, or appellate practice. Strong research and writing skills essential.' },
  { title: 'Associate — Corporate Commercial', location: 'Lagos', type: 'Full-time', desc: 'We are looking for an associate with experience in corporate structuring, mergers and acquisitions, regulatory compliance, and company secretarial practice.' },
  { title: 'Legal Research Assistant', location: 'Ibadan', type: 'Full-time', desc: 'Ideal for recent law school graduates called to the Nigerian Bar. You will assist partners with legal research, drafting, and case preparation across all practice areas.' },
  { title: 'Paralegal — Property & Tax', location: 'Abuja', type: 'Contract', desc: 'Experienced paralegal needed for property law documentation, tax filing support, and liaison with regulatory agencies. Attention to detail and prior experience required.' },
]

const values = [
  { icon: Users, title: 'Collaborative Culture', desc: 'We work as a team, share knowledge freely, and support each other in delivering excellent results for our clients.' },
  { icon: Briefcase, title: 'Meaningful Work', desc: 'From high-profile election petitions to complex corporate transactions, every matter you touch will challenge and grow your expertise.' },
  { icon: MapPin, title: 'Multi-City Presence', desc: 'With offices in Ibadan, Lagos, and Abuja, you gain exposure to diverse markets, jurisdictions, and professional networks across Nigeria.' },
]

function CareersPage() {
  useAbyssReveal()

  return (
    <main className="abyss-root">
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(201,164,92,0.07)_0%,transparent_55%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-[var(--bg)] via-[var(--bg-80)] to-transparent" />
        </div>
        <div className="relative z-10 text-center max-w-[64rem] mx-auto">
          <span className="inline-flex items-center gap-2 text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase font-semibold mb-6">
            <span className="w-6 h-px bg-[var(--gold)]/40" />
            Join Our Chambers
            <span className="w-6 h-px bg-[var(--gold)]/40" />
          </span>
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold text-[var(--text-primary)] leading-[0.95] mb-6">Careers</h1>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-[1.7]">
            We are always looking for talented legal professionals who share our commitment to excellence,
            fairness, and honest communication.
          </p>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Why A & A</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Build Your Career With Us</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {values.map((item, i) => (
              <div key={item.title} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <item.icon className="drawer-icon w-8 h-8 text-[var(--gold)] mb-7 opacity-60" />
                <h3 className="font-display text-[1.5rem] font-semibold text-[var(--text-primary)] mb-3 leading-tight">{item.title}</h3>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Open Positions</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Current Openings</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="space-y-5">
            {openings.map((job, i) => (
              <div key={job.title} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <h3 className="font-display text-[1.5rem] sm:text-[1.8rem] font-semibold text-[var(--text-primary)] leading-tight">{job.title}</h3>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <span className="bg-[var(--gold-ghost)] border border-[var(--gold-border)] text-[0.65rem] tracking-[0.15em] uppercase font-semibold px-3 py-1 rounded-sm">{job.location}</span>
                    <span className="bg-[var(--gold-ghost)] border border-[var(--gold-border)] text-[0.65rem] tracking-[0.15em] uppercase font-semibold px-3 py-1 rounded-sm">{job.type}</span>
                  </div>
                </div>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7] mb-6">{job.desc}</p>
                <a href="/contact-us" className="abyss-seal-btn group inline-flex items-center gap-3 px-7 py-3 text-[0.75rem] tracking-[0.2em] uppercase font-semibold no-underline self-start">
                  <span className="relative z-10">Apply</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 px-4 border-t border-[var(--gold-border)]">
        <div className="max-w-[56rem] mx-auto text-center">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Don't See Your Role?</h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto leading-[1.7] mb-10 abyss-reveal">
            We are always interested in hearing from exceptional legal professionals. Send your CV and cover letter to our chambers.
          </p>
          <a href="mailto:info@aandaattorneys.net" className="abyss-seal-btn group inline-flex items-center gap-3 px-9 py-4 text-[0.8rem] tracking-[0.2em] uppercase font-semibold no-underline">
            <span className="relative z-10">Send Your CV</span>
            <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </a>
        </div>
      </section>
    </main>
  )
}