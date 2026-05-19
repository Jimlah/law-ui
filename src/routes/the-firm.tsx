import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Scale,
  Users,
  ArrowRight,
  Award,
  Target,
} from 'lucide-react'
import { useAbyssReveal } from '../hooks/useAbyssReveal'

export const Route = createFileRoute('/the-firm')({
  head: () => ({
    meta: [
      { title: 'The Firm — A & A Attorneys | Frontliner Chambers' },
      { name: 'description', content: 'A & A Attorneys (Frontliner Chambers) is a full-service law firm passionate about initiating promising ideas and working them out to meet the expediency of time and demands of clients. Vision: to become one of the most excellent legal services providers in Africa.' },
    ],
  }),
  component: TheFirmPage,
})

const philosophyItems = [
  { icon: Scale, title: 'The Law Comes First', desc: 'We place high premium on respect for laws and regulations, and the protection of our clients\' rights from unlawful violations in any undertaking.' },
  { icon: Users, title: 'Honest Communication', desc: 'Our working guide is clear and honest communication on engagements our services are secured for, with high assurances on confidentiality of clients\' information and communications.' },
  { icon: Award, title: 'Committed to Excellence', desc: 'We cherish thoroughness and having excellent outputs to meet set-needs and demands of our clients without compromising promptness and value expectations.' },
]

function TheFirmPage() {
  useAbyssReveal()

  return (
    <main className="abyss-root">
      <section className="relative min-h-[60vh] flex flex-col items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(201,164,92,0.07)_0%,transparent_55%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-[var(--bg)] via-[var(--bg-80)] to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-[30vh] bg-gradient-to-b from-[var(--bg-60)] to-transparent" />
        </div>
        <div className="absolute top-[20%] left-[10%] w-28 h-28 border border-[var(--gold-border)] rotate-12 animate-float opacity-20" />
        <div className="relative z-10 text-center max-w-[64rem] mx-auto">
          <span className="inline-flex items-center gap-2 text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase font-semibold mb-6">
            <span className="w-6 h-px bg-[var(--gold)]/40" />
            Frontliner Chambers
            <span className="w-6 h-px bg-[var(--gold)]/40" />
          </span>
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold text-[var(--text-primary)] leading-[0.95] mb-6">The Firm</h1>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-[1.7]">
            We are a full-service law firm with a team that focuses on providing innovative, result-oriented solutions to our clients.
            We do not appreciate a substitute for excellence.
          </p>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Vision & Mission</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Our Purpose</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-[56rem] mx-auto mb-20">
            <div className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal">
              <div className="flex items-center gap-3 mb-5">
                <Target className="w-5 h-5 text-[var(--gold)] opacity-50" />
                <span className="text-[var(--gold)] text-[0.65rem] tracking-[0.2em] uppercase font-semibold">Vision</span>
              </div>
              <p className="font-display text-[1.4rem] font-semibold text-[var(--text-primary)] mb-3">To Become One of Africa's Most Excellent Legal Services Providers</p>
              <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">
                Our vision drives every engagement. We aspire to set the standard for legal practice across the continent, combining deep expertise with an unwavering commitment to justice.
              </p>
            </div>
            <div className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: '100ms' }}>
              <div className="flex items-center gap-3 mb-5">
                <Scale className="w-5 h-5 text-[var(--gold)] opacity-50" />
                <span className="text-[var(--gold)] text-[0.65rem] tracking-[0.2em] uppercase font-semibold">Mission</span>
              </div>
              <p className="font-display text-[1.4rem] font-semibold text-[var(--text-primary)] mb-3">Simplifying Legal Complexities for Optimum Results</p>
              <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">
                Our mission is to be a commercial and dispute resolution firm that simplifies legal complexities for our clients to achieve optimum results, with fairness and honesty.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Our Philosophy</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">What We Stand For</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {philosophyItems.map((item, i) => (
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
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Leadership</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Meet The Team</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: 'Abdulrahmon Abiola Ahmed',
                role: 'Managing Partner',
                detail: 'Broad practice spanning litigation and corporate law. Has represented clients in diverse local and multinational transactions. Defended Senator Tanko Al-Makura, Senator Akwashiki Godiya, Gov. Abdullahi Sule and others from tribunal through finality. Over fifty awards and laurels. Associate of the Chartered Institute of Arbitrators (UK).',
              },
              {
                name: 'Lateef Olasile Leke-Akindele',
                role: 'Senior Partner',
                detail: 'Insightful understanding of the Nigerian legal system with experience in complex legal issues, especially dispute resolution. Former Legal Assistant to Justices of the Supreme Court and Court of Appeal. Certified fraud investigator. Practice areas include property law, employment law, electoral law, and appellate practice.',
              },
              {
                name: 'Fatimah Adesola Agbaje',
                role: 'Associate',
                detail: 'Ambitious and enthusiastic lawyer committed to continuous improvement. Interests span corporate-commercial practice and arbitration. Associate member of the Institute of Chartered Mediators and Conciliators.',
              },
              {
                name: 'Nifemi Abdulmojeed Babalola-Iyelih',
                role: 'Associate',
                detail: 'Astute researcher with interest in sports law, intellectual property, governance and regulatory advisory, corporate and commercial law, and ADR. Student member of ICSAN. Internship experience at Sportlicitors and Eaglestracker.',
              },
            ].map((m, i) => (
              <div key={m.name} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 120 + 200}ms` }}>
                <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(circle,rgba(201,164,92,0.03),transparent_70%)] -translate-y-1/2 translate-x-1/2" />
                <div className="flex items-center gap-3 mb-5">
                  <Users className="w-5 h-5 text-[var(--gold)] opacity-50" />
                  <span className="text-[var(--gold)] text-[0.65rem] tracking-[0.2em] uppercase font-semibold">{m.role}</span>
                </div>
                <h3 className="font-display text-[1.8rem] sm:text-[2.2rem] font-semibold text-[var(--text-primary)] mb-3 leading-tight">{m.name}</h3>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{m.detail}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="abyss-seal-btn group inline-flex items-center gap-3 px-9 py-4 text-[0.8rem] tracking-[0.2em] uppercase font-semibold no-underline">
              <span className="relative z-10">View Our Practice Areas</span>
              <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24 px-4">
        <div className="text-center">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-20)] to-transparent mx-auto mb-10 abyss-reveal" />
          <blockquote className="font-display text-[clamp(1.4rem,3vw,2.2rem)] text-[var(--gold)] italic leading-[1.3] max-w-3xl mx-auto abyss-reveal">
            "Truth never damages a cause that is just."
          </blockquote>
          <p className="text-[var(--text-faint)] text-[0.75rem] tracking-[0.2em] uppercase font-semibold mt-4 abyss-reveal">— Mahatma Gandhi</p>
        </div>
      </section>
    </main>
  )
}