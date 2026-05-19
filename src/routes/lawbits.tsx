import { createFileRoute } from '@tanstack/react-router'
import { FileText, ArrowRight } from 'lucide-react'
import { useAbyssReveal } from '../hooks/useAbyssReveal'

export const Route = createFileRoute('/lawbits')({
  head: () => ({
    meta: [
      { title: 'LawBits — A & A Attorneys | Frontliner Chambers' },
      { name: 'description', content: 'Insights and analysis on Nigerian law and legal matters from A & A Attorneys. Educative content on law and legal developments.' },
    ],
  }),
  component: LawBitsPage,
})

const articles = [
  {
    title: 'The Impacts of Corona Virus Disease (COVID-19) on Pre-Existing Contracts in Nigeria',
    date: 'Nov 20, 2022',
    category: 'LawBits',
    authors: 'M. T. Adekilekun, A. A. Ahmed & W. O. Ogbewole',
    excerpt: 'The new Coronavirus disease has taken the entire world by storm, spreading like a wildfire. Consequently, various business plans and global events were cancelled, contracts were aborted and up until this point, the world is still counting its losses. This article examines the impact of COVID-19 on pre-existing contracts under Nigerian law.',
  },
]

function LawBitsPage() {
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
            Knowledge & Insights
            <span className="w-6 h-px bg-[var(--gold)]/40" />
          </span>
          <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold text-[var(--text-primary)] leading-[0.95] mb-6">LawBits</h1>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-[1.7]">
            Educative content on law and legal matters. We share insights that empower
            our audience to navigate the Nigerian legal landscape with confidence.
          </p>
        </div>
      </section>

      <section className="relative py-32 sm:py-40 px-4">
        <div className="max-w-[72rem] mx-auto">
          <div className="text-center mb-20 sm:mb-24">
            <p className="text-[var(--gold)] text-[0.7rem] tracking-[0.35em] uppercase mb-5 font-semibold abyss-reveal">Published Articles</p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[var(--text-primary)] mb-6 abyss-reveal">The Library</h2>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[var(--gold-text-40)] to-transparent mx-auto abyss-reveal" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-[56rem] mx-auto">
            {articles.map((article, i) => (
              <div key={article.title} className="vault-drawer p-8 sm:p-10 rounded-sm abyss-reveal flex flex-col" style={{ transitionDelay: `${i * 120 + 200}ms` }}>
                <div className="flex items-center gap-3 mb-5">
                  <FileText className="w-5 h-5 text-[var(--gold)] opacity-50" />
                  <span className="text-[var(--gold)] text-[0.65rem] tracking-[0.2em] uppercase font-semibold">{article.category}</span>
                </div>
                <h3 className="font-display text-[1.4rem] font-semibold text-[var(--text-primary)] mb-3">{article.title}</h3>
                <p className="text-[var(--text-faint)] text-[0.7rem] tracking-[0.05em] mb-4">{article.date} — {article.authors}</p>
                <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7] mb-8 flex-1">{article.excerpt}</p>
                <div
                  className="abyss-seal-btn group inline-flex items-center gap-3 px-7 py-3 text-[0.75rem] tracking-[0.2em] uppercase font-semibold self-start cursor-pointer"
                  onClick={() => alert('Full article coming soon.')}
                >
                  <span className="relative z-10">Read Article</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center abyss-reveal">
            <div className="vault-drawer p-8 sm:p-12 rounded-sm max-w-md mx-auto">
              <h3 className="font-display text-[1.5rem] font-semibold text-[var(--text-primary)] mb-3">Subscribe to LawBits</h3>
              <p className="text-[var(--text-muted)] text-[0.875rem] leading-[1.7] mb-6">
                Get our latest insights on Nigerian law delivered directly to your inbox.
              </p>
              <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="abyss-input text-sm"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="abyss-input text-sm"
                />
                <button type="submit" className="abyss-seal-btn group w-full px-7 py-3 text-[0.75rem] tracking-[0.2em] uppercase font-semibold flex items-center justify-center gap-3">
                  <span className="relative z-10">Subscribe</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 px-4 border-t border-[var(--gold-border)]">
        <div className="max-w-[56rem] mx-auto text-center">
          <blockquote className="font-display text-[clamp(1.4rem,3vw,2rem)] text-[var(--gold)] italic leading-[1.3] max-w-3xl mx-auto">
            "The law is reason, free from passion."
          </blockquote>
          <p className="text-[var(--text-faint)] text-[0.75rem] tracking-[0.2em] uppercase font-semibold mt-4">— Aristotle</p>
        </div>
      </section>
    </main>
  )
}