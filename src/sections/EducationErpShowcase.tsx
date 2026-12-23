import { useState } from 'react'
import {
  Award,
  CheckCircle2,
  FileSpreadsheet,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { useDemo } from '@/components/ui/DemoDialog'
import { company } from '@/lib/config'
import { cn } from '@/lib/utils'

interface PortalTab {
  id: string
  role: string
  headline: string
  caption: string
  image: string
  alt: string
  highlights: string[]
}

const PORTAL_TABS: PortalTab[] = [
  {
    id: 'admin',
    role: 'Admin & IQAC',
    headline: '1-Click AICTE, NAAC, NBA, NIRF & AISHE Reports',
    caption:
      'Switch between Affiliated and Autonomous modes to export letterhead PDFs, editable DOCX, and official DVV Excel workbooks — all reconciled from live campus data.',
    image: '/erp-screenshots/admin-portal.png',
    alt: 'Trihub Education ERP Admin and IQAC Statutory Reports dashboard showing AICTE, NAAC, NBA, NIRF and AISHE exports',
    highlights: [
      'AICTE Mandatory Disclosure (Annexure-18 — 16 Sections)',
      'NAAC SSR / AQAR / Binary-MBGL + Official DVV Excel',
      'NIRF Engineering DCS & AISHE DCF-II (ONOD Synced)',
    ],
  },
  {
    id: 'hod',
    role: 'HOD & NBA Cell',
    headline: 'NBA Tier-I & Tier-II SAR with Auto SFR & 1:2:6 Cadre',
    caption:
      'Department heads monitor faculty syllabus coverage, approve 15-section Master Course Files, and export complete 1,000-mark NBA SAR dossiers in PDF, DOCX, and XLSX.',
    image: '/erp-screenshots/hod-portal.png',
    alt: 'Trihub Education ERP HOD Portal showing department accreditation, NBA SAR Tier-I and Tier-II exports, and faculty workload',
    highlights: [
      'Automated SFR (1:20), 1:2:6 Cadre Ratio & FQ Index',
      'Program-level PO / PSO Attainment (Table B.3.3.2c)',
      'Department-scoped Course Files & Attendance Audits',
    ],
  },
  {
    id: 'faculty',
    role: 'Faculty & OBE',
    headline: 'Zero-Paperwork Course Files, Lesson Plans & Teaching Diary',
    caption:
      'Faculty log attendance and 30-second teaching diary entries daily — Trihub automatically compiles their 15-section NBA/NAAC Course File, CO-PO Excel formulas, and Attendance Detention registers.',
    image: '/erp-screenshots/faculty-portal.png',
    alt: 'Trihub Education ERP Faculty Portal showing lesson plans, teaching diary, CO-PO attainment and attendance detention report exports',
    highlights: [
      'Unit-wise Course Plan with Bloom’s Taxonomy & CBS',
      'Formula-driven 80:20 Direct + Indirect CO-PO Excel',
      'Slow/Fast Learners & Mentor-Mentee Counseling Logs',
    ],
  },
  {
    id: 'student',
    role: 'Student Lifecycle',
    headline: 'Admission-to-LC Automation with 5-Department No-Dues Gate',
    caption:
      'Every student’s 4-year journey — FY, SY, TY, Final Year, SGPA/CGPA, Backlogs/ATKT, and mandatory 5-department No-Dues clearance (Accounts, Library, Hostel, Labs, Exams) — tracked live before Leaving Certificate issuance.',
    image: '/erp-screenshots/student-portal.png',
    alt: 'Trihub Education ERP Student Portal showing live 7-stage lifecycle stepper, SGPA/CGPA, backlogs and 5-department No-Dues gate',
    highlights: [
      'Auto-sync Exam Results -> Backlogs (ATKT) & SGPA/CGPA',
      'Hard-blocks Leaving Certificate (LC) if any dues are open',
      'Auto-generates next-year fees on semester promotion',
    ],
  },
]

const PILLARS = [
  {
    icon: GraduationCap,
    title: 'Affiliated + Autonomous Ready',
    body: 'Start on Affiliated University norms (NBA Tier-II, 75% detention, university CIA) and flip one switch when you become Autonomous (CBCS, Blind Coding, Grace Moderation, NAD/ABC, NBA Tier-I).',
  },
  {
    icon: FileSpreadsheet,
    title: '26 Statutory PDF, DOCX & XLSX Deliverables',
    body: 'Native publication-grade PDFs with college letterhead, repeating tables, SHA-256 verification hashes, editable Word docs, and formula-driven Excel templates — never raw screenshots.',
  },
  {
    icon: ShieldCheck,
    title: '12-Role Verified RBAC & Zero Fee Leakage',
    body: 'Strict role-scoped portals for Admin, Principal, HOD, Faculty, Student, IQAC, Exam Cell, Finance, Librarian, HR, Office & Parent. 5-Department No-Dues automatically gates LC issuance.',
  },
  {
    icon: Award,
    title: '10-Day Cloud or On-Premise Deployment',
    body: 'Launch on Trihub Managed Cloud SaaS (₹250–₹850/student/year), Dedicated AWS Mumbai Cloud, or College On-Premise Server with full data migration and faculty training.',
  },
]

export function EducationErpShowcase() {
  const [activeId, setActiveId] = useState<string>(PORTAL_TABS[0].id)
  const [calcStudents, setCalcStudents] = useState<number>(1000)
  const [calcMode, setCalcMode] = useState<'AFFILIATED' | 'AUTONOMOUS'>('AFFILIATED')
  const { open: openDemo } = useDemo()
  const active = PORTAL_TABS.find((t) => t.id === activeId) ?? PORTAL_TABS[0]

  const ratePerStudent = calcMode === 'AUTONOMOUS' ? 500 : 325
  const annualEstimate = Math.max(calcMode === 'AUTONOMOUS' ? 500000 : 250000, calcStudents * ratePerStudent)
  const facultyHoursSaved = Math.round((calcStudents / 20) * 18)
  const waQuoteUrl = `https://wa.me/${company.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hi Trihub Team, I used the College ERP Calculator on trihub.tech:\nMode: ${calcMode}\nStudents: ${calcStudents}\nEstimated Founding Partner Quote: Rs. ${annualEstimate.toLocaleString('en-IN')}/yr\nPlease share the sample PDFs & 14-day free pilot details.`,
  )}`

  return (
    <section
      id="education-erp"
      aria-labelledby="education-erp-heading"
      className="relative border-y border-black/[0.06] bg-[#F7F8FA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="education-erp-heading"
          eyebrow="Trihub Higher-Education ERP"
          title="Built for Indian Affiliated & Autonomous Colleges — From Admission to Leaving Certificate"
          lead="Live, production-verified campus ERP with 12 role-based portals, automated 5-department No-Dues gating, and 1-click AICTE, NAAC, NBA, NIRF & AISHE statutory reports."
        />

        {/* Interactive Real-Screenshot Portal Switcher */}
        <div className="mt-10 rounded-2xl border border-black/[0.08] bg-white p-4 shadow-sm sm:p-6">
          <div
            role="tablist"
            aria-label="Live ERP Portal Previews"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-4"
          >
            <div className="flex flex-wrap gap-2">
              {PORTAL_TABS.map((tab) => {
                const isSelected = tab.id === active.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(tab.id)}
                    className={cn(
                      'rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm',
                      isSelected
                        ? 'bg-[#0F172A] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
                    )}
                  >
                    {tab.role}
                  </button>
                )
              })}
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <Users className="h-3.5 w-3.5" />
              Real Live ERP Screens (Zero Mockups)
            </span>
          </div>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h3 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                {active.headline}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {active.caption}
              </p>
              <ul className="space-y-2.5 pt-1">
                {active.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Button onClick={() => openDemo('demo', 'ERP')}>
                  Book Live College ERP Demo
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-lg">
                <div className="flex items-center gap-1.5 border-b border-slate-800 bg-slate-950 px-3.5 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    erp.trihub.tech — {active.role} Portal (Live Production View)
                  </span>
                </div>
                <img
                  src={active.image}
                  alt={active.alt}
                  loading="lazy"
                  className="block w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Selling Pillars */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="rounded-xl border border-black/[0.07] bg-white p-5 shadow-sm"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <h4 className="text-sm font-semibold text-slate-900">
                  {p.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {p.body}
                </p>
              </div>
            )
          })}
        </div>

        {/* Interactive Per-Student College ERP Pricing & ROI Calculator (Lead Magnet) */}
        <div className="mt-8 rounded-2xl border border-slate-900/10 bg-[#0F172A] p-6 text-white shadow-lg sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                Instant Founding Partner Quote & ROI Calculator
              </span>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Estimate Your Campus ERP Cost & Faculty Hours Saved
              </h3>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setCalcMode('AFFILIATED')}
                  className={cn(
                    'rounded-lg px-3.5 py-2 text-xs font-semibold transition',
                    calcMode === 'AFFILIATED'
                      ? 'bg-white text-slate-900'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20',
                  )}
                >
                  Affiliated College (NAAC + NBA Tier-II)
                </button>
                <button
                  type="button"
                  onClick={() => setCalcMode('AUTONOMOUS')}
                  className={cn(
                    'rounded-lg px-3.5 py-2 text-xs font-semibold transition',
                    calcMode === 'AUTONOMOUS'
                      ? 'bg-white text-slate-900'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20',
                  )}
                >
                  Autonomous NEP-2020 (COE + NBA Tier-I)
                </button>
              </div>
              <div className="pt-2">
                <div className="flex justify-between text-xs font-medium text-slate-300">
                  <span>Active Student Strength</span>
                  <span className="font-mono text-sm font-bold text-white">
                    {calcStudents.toLocaleString('en-IN')} Students
                  </span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={5000}
                  step={100}
                  value={calcStudents}
                  onChange={(e) => setCalcStudents(Number(e.target.value))}
                  aria-label="Active Student Strength"
                  className="mt-2 w-full accent-emerald-400"
                />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5 lg:col-span-5">
              <div className="text-xs text-slate-300">
                Founding Partner Annual Estimate ({calcMode})
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-white sm:text-3xl">
                ₹{annualEstimate.toLocaleString('en-IN')}{' '}
                <span className="text-xs font-normal text-slate-400">/ year (+ GST)</span>
              </div>
              <div className="mt-2 text-xs text-emerald-300">
                Saves ~{facultyHoursSaved.toLocaleString('en-IN')} faculty hours/semester on Course Files, CO-PO & NAAC/NBA reports
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={waQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#15803D]"
                >
                  Get Quote + Free Pilot on WhatsApp
                </a>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                <a
                  href="/samples/TriHub-Sample-NBA-NAAC-Course-File.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-medium text-slate-200 transition hover:bg-white/15"
                >
                  Sample Course File PDF
                </a>
                <a
                  href="/samples/TriHub-Official-Ecosystem-Brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-full border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-medium text-slate-200 transition hover:bg-white/15"
                >
                  Official TriHub Brochure PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
