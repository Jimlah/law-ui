import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Scale,
  Gavel,
  Building2,
  Landmark,
  ArrowRight,
  FileText,
  Shield,
  Briefcase,
} from 'lucide-react'
import { useAbyssReveal } from '../hooks/useAbyssReveal'

export const Route = createFileRoute('/services')({
  head: () => ({
    meta: [
      { title: 'Services — A & A Attorneys | Frontliner Chambers' },
      { name: 'description', content: 'A & A Attorneys offers expert legal services in corporate commercial practice, litigation & alternative dispute resolution, energy & environmental law, and taxation across Nigeria.' },
    ],
  }),
  component: ServicesPage,
})

const primaryAreas = [
  {
    icon: Building2,
    title: 'Corporate Commercial Practice',
    desc: 'Our services in this area cover interfacing with regulatory agencies to ensure smooth operation of our corporate clients, advising on company structuring and restructuring, mergers and acquisitions, corporate governance, company secretarial services, company registration and continuation, and regulatory compliance.',
    highlights: ['Company Structuring & Restructuring', 'Mergers & Acquisitions', 'Corporate Governance', 'Company Secretarial Services', 'Regulatory Compliance'],
  },
  {
    icon: Gavel,
    title: 'Litigation & Alternative Dispute Resolution',
    desc: 'We acknowledge that there is no single route to resolving disputes. This is why we have equipped ourselves in both litigation and alternative dispute resolution (ADR). We have been involved in high-profile litigation across different sectors and we are proud of the successes recorded.',
    highlights: ['High-Profile Litigation', 'Mediation & Arbitration', 'Election Petitions', 'Appellate Practice', 'Cross-Border Disputes'],
  },
  {
    icon: Landmark,
    title: 'Energy & Environmental Law',
    desc: 'We advise on a wide range of energy and environmental issues ranging from compliance with environmental standards, interfacing with regulatory bodies in the environmental and energy sector, oil and gas transactions, and power sector advisory.',
    highlights: ['Environmental Compliance', 'Oil & Gas Advisory', 'Power Sector Regulation', 'Environmental Impact Assessment', 'Energy Sector Disputes'],
  },
  {
    icon: Scale,
    title: 'Taxation',
    desc: 'At A & A Attorneys, we are aware of the vital role played by taxation in the development of a nation. To this end, we advise our clients to ensure that they do not run foul of their tax responsibilities, while also protecting them from any overbearingness from the authorities.',
    highlights: ['Corporate Tax Planning', 'Tax Compliance Advisory', 'Tax Dispute Resolution', 'Regulatory Interface', 'Multi-Jurisdictional Taxation'],
  },
]

const additionalAreas = [
  { icon: Briefcase, title: 'Crisis Management', desc: 'Swift, strategic counsel when reputational, legal, or operational crises demand immediate and decisive action.' },
  { icon: FileText, title: 'Legal Consultancy', desc: 'Expert advisory on complex legal matters, providing clarity and strategic direction for individuals and organisations.' },
  { icon: Shield, title: 'Company Registration & Continuation', desc: 'End-to-end support for incorporating entities and managing ongoing statutory obligations across Nigeria.' },
]

function ServicesPage() {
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
            Practice Areas
            <span className="w-6 h-px bg-[var(--gold)]/40" />
          </span>
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold text-[var(--text-primary)] leading-[0.95] mb-6">Our Services</h1>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-[1.7]">
            We pride ourselves on providing our clients with qualitative service within the shortest possible time. Our expertise spans multiple areas of law.
          </p>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Primary Practice</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Core Areas of Law</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="space-y-8">
            {primaryAreas.map((area, i) => (
              <div key={area.title} className="vault-drawer p-8 sm:p-12 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle,rgba(201,164,92,0.03),transparent_70%)] -translate-y-1/4 translate-x-1/4" />
                <div className="flex items-center gap-3 mb-6">
                  <area.icon className="w-7 h-7 text-[var(--gold)] opacity-70" />
                  <h3 className="font-display text-[1.8rem] sm:text-[2.2rem] font-semibold text-[var(--text-primary)] leading-tight">{area.title}</h3>
                </div>
                <p className="text-[var(--text-secondary)] text-[0.9375rem] leading-[1.7] mb-8 max-w-3xl">{area.desc}</p>
                <div className="flex flex-wrap gap-3">
                  {area.highlights.map((h) => (
                    <span key={h} className="bg-[var(--gold-ghost)] border border-[var(--gold-border)] text-[0.7rem] tracking-[0.1em] uppercase font-semibold px-4 py-2 rounded-sm">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Also Offering</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Additional Services</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {additionalAreas.map((area, i) => (
              <div key={area.title} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <area.icon className="drawer-icon w-8 h-8 text-[var(--gold)] mb-7 opacity-60" />
                <h3 className="font-display text-[1.5rem] font-semibold text-[var(--text-primary)] mb-3 leading-tight">{area.title}</h3>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[56rem] mx-auto text-center">
          <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Our Approach</p>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">How We Work</h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto mb-12 abyss-reveal" />

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'We begin with a thorough understanding of your matter. Initial consultations allow us to assess the situation and outline a strategic approach tailored to your needs.' },
              { step: '02', title: 'Strategy', desc: 'Our team develops a comprehensive strategy, drawing on deep expertise across multiple practice areas and court hierarchies. Every argument is load-tested against precedent.' },
              { step: '03', title: 'Execution', desc: 'We pursue your matter with precision and vigour — whether through negotiation, mediation, arbitration, or aggressive litigation across all court levels.' },
              { step: '04', title: 'Resolution', desc: 'We deliver favourable outcomes through every available channel, protecting your interests while maintaining the highest standards of professional ethics.' },
            ].map((s, i) => (
              <div key={s.step} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <div className="flex items-center gap-4 mb-5">
                  <span className="font-display text-[2.5rem] font-semibold text-[var(--gold)] opacity-25 leading-none">{s.step}</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-[var(--gold-divider-strong)] to-transparent" />
                </div>
                <h3 className="font-display text-[1.5rem] font-semibold text-[var(--text-primary)] mb-3">{s.title}</h3>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 px-4 border-t border-[var(--gold-border)]">
        <div className="max-w-[56rem] mx-auto text-center">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Need Legal Counsel?</h2>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-xl mx-auto leading-[1.7] mb-10 abyss-reveal">
            Our expertise and competence are predicated on the diversity of clientele we have represented and continue to represent.
          </p>
          <Link to="/contact-us" className="abyss-seal-btn group inline-flex items-center gap-3 px-9 py-4 text-[0.8rem] tracking-[0.2em] uppercase font-semibold no-underline">
            <span className="relative z-10">Request Consultation</span>
            <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </main>
  )
}