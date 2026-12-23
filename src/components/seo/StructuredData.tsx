import { company, site } from '@/lib/config'
import { faqs } from '@/data/faq'
import { sitePages, type SitePageId } from '@/data/pages'

/**
 * JSON-LD entity graph. Rendered into the prerendered HTML so search engines
 * and AI answer engines see one consistent description of who Trihub is, who
 * publishes it, and how it relates to triversesolutions.co.in.
 */
const ORG_ID = `${company.url}/#organization`
const SITE_ID = `${site.url}/#website`
const APP_ID = `${site.url}/#software`

function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: company.name,
    legalName: company.legalName,
    url: company.url,
    email: company.email,
    telephone: company.phone,
    foundingDate: String(company.foundingYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      postalCode: company.address.postalCode,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'CIN', value: company.cin },
      { '@type': 'PropertyValue', propertyID: 'Udyam', value: company.udyam },
    ],
    sameAs: company.sameAs,
    brand: { '@id': APP_ID },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: site.contactEmail,
      areaServed: 'IN',
      availableLanguage: ['en'],
    },
  }
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${site.url}/`,
    name: 'Trihub',
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  }
}

function software() {
  return {
    '@type': 'SoftwareApplication',
    '@id': APP_ID,
    name: 'Trihub Education & Business ERP',
    url: `${site.url}/`,
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: 'Higher-Education College ERP, NAAC/NBA/AICTE Accreditation, CRM & Automation',
    operatingSystem: 'Web, Cloud SaaS, On-Premise',
    description:
      'Trihub is an Indian Higher-Education ERP and business software platform built for both Affiliated and Autonomous colleges, automating Admission-to-Leaving-Certificate (LC) workflows, 5-department No-Dues clearance, OBE CO-PO attainment, and 1-click AICTE, NAAC (RAF/Binary/MBGL), NBA (Tier-I & Tier-II), NIRF and AISHE reports in PDF, DOCX and XLSX.',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: '250',
      highPrice: '850',
      offerCount: '4',
      description: 'Per-student per-year SaaS tiers (Essential, Pro Accreditation, Autonomous NEP-2020 Enterprise, Multi-Campus Trust) plus Dedicated Cloud or On-Premise options.',
    },
    featureList: [
      'Higher-Education ERP: Affiliated & Autonomous dual-mode college management',
      '1-Click Statutory Reports (PDF, DOCX, Formula XLSX): AICTE Annexure-18, NAAC SSR/AQAR/DVV/MBGL, NBA Tier-I & Tier-II SAR, NIRF DCS, AISHE DCF-II',
      'Faculty OBE Automation: 15-Section Master Course File, Lesson Plans, Teaching Diary, 80:20 CO-PO/PSO Attainment & Attendance Detention Register',
      'Admission-to-LC Lifecycle: Automated Backlog/ATKT & SGPA/CGPA sync, Promotion Fee Generation, 5-Department No-Dues Gate & QR-verified Leaving Certificate',
      'Autonomous Examination Suite: Blind Coding, Grace Moderation, Revaluation, Transcripts & NAD/ABC CSV export',
      '12-Role RBAC Portals: Admin, Principal, HOD, Faculty, Student, IQAC, Exam Cell, Finance, Librarian, HR, Office & Parent',
      'CRM, Workflow Automation & Custom Enterprise Software',
    ],
    screenshot: [
      `${site.url}/erp-screenshots/admin-portal.png`,
      `${site.url}/erp-screenshots/hod-portal.png`,
      `${site.url}/erp-screenshots/faculty-portal.png`,
      `${site.url}/erp-screenshots/student-portal.png`,
    ],
    publisher: { '@id': ORG_ID },
    provider: { '@id': ORG_ID },
    image: `${site.url}/og-image.png`,
  }
}

type Page = SitePageId | 'privacy' | 'terms' | 'not-found'

export function StructuredData({ page }: { page: Page }) {
  if (page === 'not-found') return null
  const graph: object[] = [organization(), website()]

  if (page === 'home') {
    graph.push(software())
  } else {
    const route = sitePages.find((item) => item.id === page)
    const name = page === 'privacy' ? 'Privacy Policy' : page === 'terms' ? 'Terms of Use' : route?.name
    const url = page === 'privacy' || page === 'terms' ? `${site.url}/${page}/` : `${site.url}${route?.path ?? '/'}`
    graph.push(
      { '@type': 'WebPage', '@id': url, url, name, isPartOf: { '@id': SITE_ID }, publisher: { '@id': ORG_ID } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trihub', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    )
  }

  if (page === 'faq') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${site.url}/faq/#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }

  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
