import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowRight, BookOpen, CheckCircle2, Download, FileText, MessageCircle } from 'lucide-react'
import { ErpFooter, ErpHeader } from '@/components/layout/ErpSiteChrome'
import { DemoProvider, useDemo } from '@/components/ui/DemoDialog'
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat'
import { erpBlogArticles, type ErpBlogArticle } from '@/data/erpBlogArticles'
import { company, site } from '@/lib/config'
import { bindPointer } from '@/lib/pointer'

const categories = ['All', 'NAAC & IQAC', 'NBA & OBE', 'Faculty & Academics', 'AICTE & Statutory', 'Campus ERP', 'Comparison'] as const

const WA_NUMBER = company.phone.replace(/[^0-9]/g, '')

const blogGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': `${site.erpUrl}/blogs/#blog`,
      url: `${site.erpUrl}/blogs/`,
      name: 'Trihub Education ERP Knowledge Hub — NAAC, NBA OBE, AICTE & Campus ERP Guides',
      description:
        'Actionable Indian Higher-Education guides on NAAC Binary Accreditation & MBGL, NBA Tier-I/II CO-PO Attainment, 15-Section Digital Course Files, AICTE Annexure-18, and College ERP comparison.',
      publisher: { '@id': `${company.url}/#organization` },
      blogPost: erpBlogArticles.map((article) => ({
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        url: `${site.erpUrl}/blogs/#${article.slug}`,
        keywords: article.keywords.join(', '),
        author: { '@type': 'Organization', name: company.legalName },
        publisher: { '@id': `${company.url}/#organization` },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.erpUrl}/blogs/#faq`,
      mainEntity: erpBlogArticles.map((article) => ({
        '@type': 'Question',
        name: article.title,
        acceptedAnswer: {
          '@type': 'Answer',
          text: article.directAnswer,
        },
      })),
    },
  ],
}

function ArticleCard({ article }: { article: ErpBlogArticle }) {
  const { open } = useDemo()
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Hi Trihub team, I read "${article.title}" on erp.trihub.tech/blogs and want a 15-min live demo + sample report pack for our college.`,
  )}`

  return (
    <article
      id={article.slug}
      className="scroll-mt-24 rounded-2xl border border-line bg-surface p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-2">
        <span className="rounded-full bg-accent/10 px-3 py-1 font-semibold text-accent-ink">
          {article.category}
        </span>
        <span>{article.readTime}</span>
        <span>·</span>
        <time dateTime={article.publishedAt}>Updated {article.publishedAt}</time>
      </div>

      <h2 className="mt-4 text-h2 font-semibold leading-tight text-ink">{article.title}</h2>

      <div className="mt-5 rounded-xl border-l-4 border-accent bg-canvas p-4 sm:p-5">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-accent-ink">
          Executive Summary
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink sm:text-base">{article.directAnswer}</p>
      </div>

      <div className="mt-6 space-y-6">
        {article.sections.map((section) => (
          <div key={section.heading}>
            <h3 className="text-lg font-semibold text-ink">{section.heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2 sm:text-base">{section.body}</p>
            {section.bullets && (
              <ul className="mt-3 space-y-2">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {article.comparisonTable && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-line">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-ink text-white">
              <tr>
                {article.comparisonTable.headers.map((header) => (
                  <th key={header} className="px-4 py-3 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-canvas">
              {article.comparisonTable.rows.map((row) => (
                <tr key={row[0]}>
                  <td className="px-4 py-3 font-semibold text-ink">{row[0]}</td>
                  <td className="px-4 py-3 font-medium text-emerald-700">{row[1]}</td>
                  <td className="px-4 py-3 text-ink-2">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={() => open('demo', 'ERP')}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90"
        >
          Book 15-Min Live Demo
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp for Free Pilot
        </a>
        <a
          href="/samples/TriHub-Sample-NBA-NAAC-Course-File.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition hover:border-ink/30"
        >
          <Download className="h-4 w-4 text-accent" aria-hidden />
          Download Sample Course File PDF
        </a>
      </div>
    </article>
  )
}

function ErpBlogsContent() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>('All')
  const { open } = useDemo()

  const filtered =
    selectedCategory === 'All'
      ? erpBlogArticles
      : erpBlogArticles.filter((article) => article.category === selectedCategory)

  return (
    <main id="main" className="container-x flex-1 py-14 sm:py-20">
      <section aria-labelledby="erp-blogs-title" className="max-w-3xl">
        <p className="eyebrow inline-flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-accent" aria-hidden />
          Trihub Education ERP · Accreditation &amp; Campus Guides
        </p>
        <h1 id="erp-blogs-title" className="mt-4 text-h1 font-semibold">
          NAAC, NBA OBE, AICTE &amp; College ERP Playbooks for Indian Institutes.
        </h1>
        <p className="mt-4 text-lead text-ink-2">
          Practical guides for Principals, IQAC Coordinators, HODs, and Trustees on automating NAAC Binary/MBGL,
          NBA Tier-I &amp; Tier-II CO–PO attainment, 15-section faculty course files, and Admission-to-LC workflows.
        </p>
      </section>

      {/* Free Lead Magnet Download Banner */}
      <section
        aria-label="Free Accreditation Sample Downloads"
        className="mt-10 rounded-2xl bg-ink p-6 text-white sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              FREE ACCREDITATION SPECIMENS (FICTIONAL DEMO CAMPUS)
            </p>
            <h2 className="mt-2 text-xl font-semibold sm:text-2xl">
              Inspect Real 1-Click ERP Output Before Booking a Demo.
            </h2>
            <p className="mt-2 text-sm text-white/75">
              Download our live-generated 15-Section NBA/NAAC Master Course File PDF and 2026 TriHub Founding Partner
              ERP Brochure (includes transparent per-student pricing and 10-day rollout plan).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/samples/TriHub-Sample-NBA-NAAC-Course-File.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white/90"
            >
              <FileText className="h-4 w-4 text-accent" aria-hidden />
              Sample Course File PDF
            </a>
            <a
              href="/samples/TriHub-Official-Ecosystem-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Download className="h-4 w-4" aria-hidden />
              Official TriHub Brochure PDF
            </a>
          </div>
        </div>
      </section>

      {/* Category Filter + Quick Index */}
      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by category">
        {categories.map((cat) => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'bg-ink text-white'
                  : 'border border-line bg-surface text-ink-2 hover:border-ink/30 hover:text-ink'
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {/* Quick Jump Directory */}
      <nav aria-label="Article directory" className="mt-6 rounded-xl border border-line bg-surface/60 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-2">Jump to Guide</p>
        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <li key={article.slug}>
              <a
                href={`#${article.slug}`}
                className="block text-sm font-medium text-accent-ink hover:underline"
              >
                → {article.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Full Prerendered Pillar Articles */}
      <div className="mt-10 space-y-8">
        {filtered.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>

      {/* Bottom Lead Capture CTA */}
      <section className="mt-14 rounded-2xl border border-line bg-surface p-8 text-center">
        <h2 className="text-h2 font-semibold text-ink">
          Want to see these 26 reports generated from your college’s own data?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-2 sm:text-base">
          Start a zero-risk 14-day pilot for your Affiliated or Autonomous campus. Our engineering team handles
          setup, faculty onboarding, and sample NAAC/NBA/AICTE report generation in 10 days.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => open('demo', 'ERP')}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/90"
          >
            Schedule 15-Min Walkthrough
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/30"
          >
            Explore All ERP Modules
          </a>
        </div>
      </section>
    </main>
  )
}

export default function ErpBlogsApp() {
  useEffect(bindPointer, [])

  return (
    <MotionConfig reducedMotion="user">
      <DemoProvider>
        <div className="flex min-h-svh flex-col">
          <a
            href="#main"
            className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <ErpHeader />
          <ErpBlogsContent />
          <ErpFooter />
          <WhatsAppFloat />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogGraph) }} />
      </DemoProvider>
    </MotionConfig>
  )
}
