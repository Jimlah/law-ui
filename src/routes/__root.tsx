import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'A & A Attorneys | Frontliner Chambers — Simplifying Legal Complexities' },
      { name: 'description', content: 'A & A Attorneys (Frontliner Chambers) is a leading Nigerian law firm specializing in corporate commercial practice, litigation & alternative dispute resolution, energy & environmental law, and taxation. Offices in Ibadan, Lagos, and Abuja.' },
      { name: 'keywords', content: 'A&A Attorneys, Frontliner Chambers, Nigerian law firm, corporate law Nigeria, litigation, dispute resolution, energy law, taxation, Ibadan, Lagos, Abuja, legal services Nigeria' },
      { property: 'og:title', content: 'A & A Attorneys | Frontliner Chambers' },
      { property: 'og:description', content: 'Simplifying legal complexities. A commercial and dispute resolution firm committed to excellence, fairness, and honest communication.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://www.aandaattorneys.net' },
      { property: 'og:site_name', content: 'A & A Attorneys' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'A & A Attorneys | Frontliner Chambers' },
      { name: 'twitter:description', content: 'Simplifying legal complexities. Corporate commercial practice, litigation & ADR, energy law, and taxation.' },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'A & A Attorneys' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap' },
      { rel: 'canonical', href: 'https://www.aandaattorneys.net' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#0b0d14] text-[#e2d5c5] font-sans antialiased [overflow-wrap:anywhere]">
        <Header />
        <div className="pt-[60px] sm:pt-[68px]">
          {children}
        </div>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}