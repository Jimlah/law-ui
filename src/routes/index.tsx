import { createFileRoute } from '@tanstack/react-router'
import {
  Scale,
  Gavel,
  Building2,
  Shield,
  Landmark,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Lock,
  Briefcase,
  Award,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAbyssReveal } from '../hooks/useAbyssReveal'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'A & A Attorneys | Frontliner Chambers — Simplifying Legal Complexities' },
      { name: 'description', content: 'A & A Attorneys (Frontliner Chambers) is a leading Nigerian law firm specializing in corporate commercial practice, litigation & alternative dispute resolution, energy & environmental law, and taxation. Over 500 clients served across Nigeria and internationally.' },
      { property: 'og:title', content: 'A & A Attorneys | Frontliner Chambers' },
      { property: 'og:description', content: 'Simplifying legal complexities. A commercial and dispute resolution firm committed to excellence, fairness, and honest communication.' },
    ],
  }),
  component: HomePage,
})

function HomePage() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useAbyssReveal()

  const practiceAreas = [
    { icon: Building2, title: 'Corporate Commercial Practice', desc: 'Interfacing with regulatory agencies, advising on company structuring and restructuring, mergers and acquisitions, corporate governance, and compliance. We ensure your business operates smoothly within the legal framework.' },
    { icon: Gavel, title: 'Litigation & ADR', desc: 'We acknowledge that no single route resolves all disputes. Our team combines aggressive litigation across all court hierarchies with strategic alternative dispute resolution — mediation, arbitration, and negotiation — to achieve optimal outcomes.' },
    { icon: Landmark, title: 'Energy & Environmental Law', desc: 'Advising on a wide range of energy and environmental matters — from compliance with environmental standards to interfacing with regulatory bodies in the energy sector. We protect your operations and your licence to operate.' },
    { icon: Scale, title: 'Taxation', desc: 'We advise clients to ensure tax responsibilities are met without overexposure, while protecting against overbearing enforcement. Our tax practice covers corporate tax planning, compliance, disputes, and advisory across all jurisdictional levels.' },
  ]

  const teamMembers = [
    {
      name: 'Abdulrahmon Abiola Ahmed',
      role: 'Managing Partner',
      edu: 'LL.B (Hons), B.L. Called to the Nigerian Bar.',
      bars: 'Associate, Chartered Institute of Arbitrators (UK).',
      detail: 'Managing Partner at A & A Attorneys (Frontliner Chambers). Broad practice spanning litigation and corporate law. Has represented clients in diverse local and multinational transactions. Defended Senator Tanko Al-Makura, Senator Akwashiki Godiya, Gov. Abdullahi Sule and others from tribunal through finality of petitions. Over fifty awards and laurels.',
    },
    {
      name: 'Lateef Olasile Leke-Akindele',
      role: 'Senior Partner',
      edu: 'University of Ibadan, LL.B. Called to the Nigerian Bar, 2017.',
      bars: 'Certified Fraud Investigator. Former Legal Assistant to Justices of the Supreme Court and Court of Appeal.',
      detail: 'Insightful understanding of the Nigerian legal system with experience dealing with complex legal issues, especially in dispute resolution. Practice areas include property law, employment law, electoral law and election petition litigation, with a bias for appellate practice.',
    },
    {
      name: 'Fatimah Adesola Agbaje',
      role: 'Associate',
      edu: 'University of Ilorin, LL.B. Nigerian Law School, B.L.',
      bars: 'Associate Member, Institute of Chartered Mediators and Conciliators.',
      detail: 'Ambitious and enthusiastic lawyer committed to continuous improvement. Interests span corporate-commercial practice and arbitration. Her energy and dedication make her an invaluable member of the team.',
    },
    {
      name: 'Nifemi Abdulmojeed Babalola-Iyelih',
      role: 'Associate',
      edu: 'University of Ibadan, LL.B. Called to the Nigerian Bar, 2021.',
      bars: 'Student Member, Institute of Chartered Secretaries and Administrators of Nigeria (ICSAN).',
      detail: 'Astute researcher with significant interest in sports law, intellectual property, governance and regulatory advisory, corporate and commercial law, and alternative dispute resolution. Internship experience at Sportlicitors and Eaglestracker. Highly motivated and result-oriented.',
    },
  ]

  const testimonials = [
    {
      quote: 'A & A Attorneys brought clarity and resolution to a complex corporate dispute that had dragged on for months. Their strategic approach and deep knowledge of Nigerian commercial law turned what seemed like an intractable situation into a favourable outcome.',
      name: 'Corporate Client',
      role: 'Lagos-based Conglomerate',
    },
    {
      quote: 'The team at Frontliner Chambers handled our regulatory compliance matter with precision and professionalism. They interfaced seamlessly with the relevant agencies and ensured our operations continued without disruption.',
      name: 'Energy Sector Client',
      role: 'Oil & Gas Company',
    },
    {
      quote: 'Their commitment to alternative dispute resolution saved us considerable time and resources. When litigation became necessary, they were equally formidable in court. A truly versatile firm.',
      name: 'International Client',
      role: 'Cross-border Investment Firm',
    },
  ]

  const faqs = [
    {
      q: 'What areas of law does A & A Attorneys practice?',
      a: 'We specialise in corporate commercial practice, litigation and alternative dispute resolution, energy and environmental law, and taxation. Our broad base allows us to handle matters across multiple jurisdictions in Nigeria.',
    },
    {
      q: 'Does the firm handle cases outside Ibadan?',
      a: 'Yes. With offices in Ibadan, Lagos, and Abuja, and partnerships across Nigeria, we represent clients in courts and tribunals nationwide. We also advise on international matters.',
    },
    {
      q: 'What is the firm\'s approach to dispute resolution?',
      a: 'We believe in exploring every avenue. While we are formidable in court, we actively encourage mediation, arbitration, and negotiation where appropriate. We pursue the route that delivers the best outcome for our clients.',
    },
    {
      q: 'How can I engage A & A Attorneys?',
      a: 'Reach out to us through our contact form, email, or phone. We offer initial consultations to understand your matter and outline a strategic approach before formal engagement.',
    },
    {
      q: 'What types of clients does the firm serve?',
      a: 'We serve a diverse clientele — from individuals and small businesses to multinational corporations and government officials. Over 500 clients across Nigeria and internationally trust us with their legal matters.',
    },
    {
      q: 'Does the firm offer pro bono services?',
      a: 'As trustees of not-for-profit organisations, we are committed to giving back. We handle select pro bono matters, particularly in areas of education and human rights development.',
    },
  ]

  return (
    <main className="abyss-root">
      <div className="noise-overlay" aria-hidden="true" />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[15%] left-[20%] w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.035),transparent_65%)] animate-ambient" />
        <div className="absolute top-[45%] right-[15%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(184,115,51,0.025),transparent_65%)] animate-ambient-2" />
        <div className="absolute bottom-[10%] left-[40%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.02),transparent_65%)] animate-ambient" style={{ animationDelay: '4s' }} />
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(201,164,92,0.07)_0%,transparent_55%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-[var(--bg)] via-[var(--bg-80)] to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-[30vh] bg-gradient-to-b from-[var(--bg-60)] to-transparent" />
        </div>

        <div className="absolute top-[12%] left-[8%] w-40 h-40 border border-[var(--gold-border)] rotate-45 animate-float opacity-40" />
        <div className="absolute top-[22%] right-[12%] w-28 h-28 border border-[rgba(184,115,51,0.07)] animate-float-slow opacity-30" />
        <div className="absolute bottom-[25%] left-[18%] w-20 h-20 border border-[var(--gold-border)] rotate-12 animate-float-delay opacity-25" />

        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-[0.03] pointer-events-none" style={{ transform: `translate(-50%, 0) rotate(${scrollY * 0.02}deg)` }}>
          <div className="w-full h-full border border-[var(--gold-border)] rounded-full" />
          <div className="absolute inset-[15%] border border-[var(--gold-border)] rounded-full" />
          <div className="absolute inset-[30%] border border-[var(--gold-border)] rounded-full" />
        </div>

        <div className="relative z-10 text-center max-w-[64rem] mx-auto">
          <div className="inline-block mb-8 opacity-0" style={{ animation: 'fade-in-up 1s cubic-bezier(0.16,1,0.3,1) 0.2s forwards' }}>
            <span className="inline-flex items-center gap-2 text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase font-semibold">
              <span className="w-6 h-px bg-[var(--gold)]/40" />
              Frontliner Chambers — Est. 2019
              <span className="w-6 h-px bg-[var(--gold)]/40" />
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.8rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-tight mb-8" style={{ opacity: 0, animation: 'fade-in-up 1.2s cubic-bezier(0.16,1,0.3,1) 0.4s forwards' }}>
            <span className="block text-[var(--text-primary)]">Simplifying Legal</span>
            <span className="block text-[var(--gold)] italic mt-2 sm:mt-3">Complexities</span>
          </h1>

          <p className="text-[var(--text-secondary)] text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-[1.7] mb-14" style={{ opacity: 0, animation: 'fade-in-up 1s cubic-bezier(0.16,1,0.3,1) 0.7s forwards' }}>
            A & A Attorneys is a commercial and dispute resolution firm committed to delivering
            excellent legal services with fairness, honesty, and strategic precision.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center" style={{ opacity: 0, animation: 'fade-in-up 1s cubic-bezier(0.16,1,0.3,1) 1s forwards' }}>
            <a href="#contact" className="abyss-seal-btn group inline-flex items-center gap-3 px-9 py-4 text-[0.8rem] tracking-[0.2em] uppercase font-semibold no-underline">
              <span className="relative z-10">Request Consultation</span>
              <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>
            <a href="/services" className="inline-flex items-center gap-3 px-9 py-4 border border-[rgba(255,255,255,0.06)] text-[var(--text-muted)] text-[0.8rem] tracking-[0.2em] uppercase font-semibold no-underline hover:border-[rgba(255,255,255,0.15)] hover:text-[var(--text-primary)] transition-all duration-500">
              Our Practice Areas
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
          <ChevronDown className="w-5 h-5 text-[var(--gold)] opacity-40 animate-bounce" />
        </div>
      </section>

      {/* ===== PRACTICE AREAS ===== */}
      <section id="practice-areas" className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Practice Areas</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Areas of Practice</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {practiceAreas.map((area, i) => (
              <div key={area.title} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <area.icon className="drawer-icon w-8 h-8 text-[var(--gold)] mb-7 opacity-60" />
                <h3 className="font-display text-[1.65rem] font-semibold text-[var(--text-primary)] mb-3 leading-tight">{area.title}</h3>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{area.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/services" className="abyss-seal-btn group inline-flex items-center gap-3 px-9 py-4 text-[0.8rem] tracking-[0.2em] uppercase font-semibold no-underline">
              <span className="relative z-10">View All Services</span>
              <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </section>

      {/* ===== ABOUT / PHILOSOPHY ===== */}
      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Our Philosophy</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">The Principles We Stand On</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Scale, title: 'The Law Comes First', desc: 'We place high premium on respect for laws and regulations, and the protection of our clients\' rights from unlawful violations in any undertaking.' },
              { icon: Shield, title: 'Honest Communication', desc: 'Clear and honest communication is our working guide. We provide straightforward counsel on engagements, with absolute assurance of confidentiality.' },
              { icon: Award, title: 'Committed to Excellence', desc: 'We cherish thoroughness and excellent outputs that meet the needs and demands of our clients — without compromising promptness or value expectations.' },
            ].map((item, i) => (
              <div key={item.title} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 100 + 200}ms` }}>
                <item.icon className="drawer-icon w-8 h-8 text-[var(--gold)] mb-7 opacity-60" />
                <h3 className="font-display text-[1.5rem] font-semibold text-[var(--text-primary)] mb-3 leading-tight">{item.title}</h3>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center abyss-reveal">
            <blockquote className="font-display text-[clamp(1.4rem,3vw,2.2rem)] text-[var(--gold)] italic leading-[1.3] max-w-3xl mx-auto">
              "Truth never damages a cause that is just."
            </blockquote>
            <p className="text-[var(--text-faint)] text-[0.75rem] tracking-[0.2em] uppercase font-semibold mt-4">— Mahatma Gandhi</p>
          </div>
        </div>
      </section>

      {/* ===== CLIENT MARQUEE ===== */}
      <section className="relative py-20 sm:py-24 overflow-hidden border-y border-[var(--gold-border)]">
        <div className="text-center mb-12 px-4">
          <p className="text-[var(--text-faint)] text-[0.7rem] tracking-[0.35em] uppercase font-semibold abyss-reveal">Trusted Across Sectors</p>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[var(--bg)] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[var(--bg)] to-transparent z-10" />
          <div className="flex animate-marquee">
            {[0, 1].map((setIdx) => (
              <div key={setIdx} className="flex items-center gap-16 sm:gap-24 shrink-0 px-8">
                {['Corporate Law', 'Dispute Resolution', 'Energy Sector', 'Taxation', 'Electoral Litigation', 'Property Law', 'Company Secretarial', 'Crisis Management'].map((area) => (
                  <span key={`${setIdx}-${area}`} className="text-[var(--text-darkest)] text-lg sm:text-2xl font-display font-semibold tracking-wide select-none whitespace-nowrap">
                    {area}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-12 px-4">
          <p className="text-[var(--text-faint)] text-[0.85rem] tracking-wide">Over <span className="text-[var(--gold)] font-semibold">500 clients</span> served across Nigeria and internationally</p>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Client Perspectives</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Voices from Our Chambers</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 120 + 200}ms` }}>
                <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(circle,rgba(201,164,92,0.03),transparent_70%)] -translate-y-1/2 translate-x-1/2" />
                <span className="block mb-6 text-[3rem] font-display font-semibold text-[var(--gold)] opacity-20 leading-none">&ldquo;</span>
                <p className="text-[var(--text-secondary)] text-[0.875rem] leading-[1.7] mb-8 relative z-10">{t.quote}</p>
                <div className="case-divider mb-4" />
                <p className="font-display text-[1.1rem] font-semibold text-[var(--text-primary)]">{t.name}</p>
                <p className="text-[var(--text-faint)] text-[0.7rem] tracking-[0.15em] uppercase font-semibold">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">The Counsel</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Our Team</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {teamMembers.map((m, i) => (
              <div key={m.name} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal" style={{ transitionDelay: `${i * 120 + 200}ms` }}>
                <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(circle,rgba(201,164,92,0.03),transparent_70%)] -translate-y-1/2 translate-x-1/2" />
                <div className="flex items-center gap-3 mb-5">
                  <Briefcase className="w-5 h-5 text-[var(--gold)] opacity-50" />
                  <span className="text-[var(--gold)] text-[0.65rem] tracking-[0.2em] uppercase font-semibold">{m.role}</span>
                </div>
                <h3 className="font-display text-[1.8rem] sm:text-[2.2rem] font-semibold text-[var(--text-primary)] mb-2 leading-tight">{m.name}</h3>
                <div className="space-y-3 mb-5">
                  <p className="text-[var(--text-faint)] text-[0.75rem] tracking-[0.05em]">{m.edu}</p>
                  <p className="text-[var(--text-faint)] text-[0.75rem] tracking-[0.05em]">{m.bars}</p>
                </div>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[52rem] mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Common Questions</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Inquiry Archive</h2>
            <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-xl mx-auto leading-[1.7]">Answers to questions we receive most often. Every inquiry is held in strictest confidence.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={faq.q} className="vault-drawer rounded-sm group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-6 sm:p-8">
                  <span className="font-display text-[1.1rem] sm:text-[1.25rem] font-semibold text-[var(--text-primary)]">{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[var(--gold)] shrink-0 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                  <div className="case-divider mb-4" />
                  <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7]">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[52rem] mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Confidential Inquiry</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">Reach Our Chambers</h2>
            <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-xl mx-auto leading-[1.7]">Every consultation is protected by attorney-client privilege. Reach out with complete confidence.</p>
          </div>

          <div className="vault-drawer p-8 sm:p-14 rounded-sm relative">
            <div className="absolute top-6 right-6"><Lock className="w-5 h-5 text-[var(--gold)] opacity-20" /></div>

            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Full Name</label>
                  <input type="text" className="abyss-input" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Email Address</label>
                  <input type="email" className="abyss-input" placeholder="you@example.com" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Phone Number</label>
                  <input type="tel" className="abyss-input" placeholder="+234 xxx xxx xxxx" />
                </div>
                <div className="space-y-2">
                  <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Practice Area</label>
                  <select className="abyss-input bg-transparent" defaultValue="">
                    <option value="" disabled>Select practice area</option>
                    <option value="corporate">Corporate Commercial Practice</option>
                    <option value="litigation">Litigation & ADR</option>
                    <option value="energy">Energy & Environmental Law</option>
                    <option value="taxation">Taxation</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[var(--text-faint)] text-[0.65rem] uppercase tracking-[0.25em] font-semibold block">Matter Description</label>
                <textarea rows={4} className="abyss-input resize-none" placeholder="Describe your matter in strictest confidence..." />
              </div>

              <div className="pt-4">
                <button type="submit" className="abyss-seal-btn group w-full sm:w-auto px-14 py-5 text-[0.8rem] tracking-[0.2em] uppercase font-semibold flex items-center justify-center gap-3">
                  <span className="relative z-10">Seal & Transmit</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>
            </form>

            <div className="mt-14 pt-10 border-t border-[var(--gold-border)] grid sm:grid-cols-3 gap-8">
              <div className="flex items-center gap-3 text-[var(--text-faint)] text-sm"><Phone className="w-4 h-4 shrink-0 opacity-50" /><span>+234 802 242 2441</span></div>
              <div className="flex items-center gap-3 text-[var(--text-faint)] text-sm"><Mail className="w-4 h-4 shrink-0 opacity-50" /><span>info@aandaattorneys.net</span></div>
              <div className="flex items-center gap-3 text-[var(--text-faint)] text-sm"><MapPin className="w-4 h-4 shrink-0 opacity-50" /><span>Ibadan, Lagos, Abuja</span></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}