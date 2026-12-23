export interface ErpBlogSection {
  heading: string
  body: string
  bullets?: string[]
}

export interface ErpBlogArticle {
  slug: string
  category: 'NAAC & IQAC' | 'NBA & OBE' | 'Faculty & Academics' | 'AICTE & Statutory' | 'Campus ERP' | 'Comparison'
  title: string
  metaDescription: string
  readTime: string
  publishedAt: string
  keywords: string[]
  directAnswer: string
  sections: ErpBlogSection[]
  comparisonTable?: {
    headers: string[]
    rows: string[][]
  }
}

export const erpBlogArticles: ErpBlogArticle[] = [
  {
    slug: 'naac-binary-accreditation-mbgl-checklist-india',
    category: 'NAAC & IQAC',
    title: 'NAAC New Binary Accreditation & MBGL (2025–2026): Complete DVV & IQAC Automation Checklist',
    metaDescription:
      'Step-by-step guide to NAAC Binary Accreditation, Maturity-Based Graded Levels (MBGL), SSR/AQAR 7 Criteria, and automated DVV evidence generation for Indian colleges.',
    readTime: '6 min read',
    publishedAt: '2026-12-23',
    keywords: [
      'NAAC accreditation software India',
      'NAAC Binary Accreditation checklist',
      'NAAC MBGL software',
      'AQAR SSR automation ERP',
      'IQAC DVV evidence ERP',
    ],
    directAnswer:
      'Under NAAC’s Dr. Radhakrishnan Committee reforms, Indian Higher Education Institutions (HEIs) are transitioning to Binary Accreditation (Accredited / Not Accredited) followed by Maturity-Based Graded Levels (MBGL Levels 1 to 5). To pass Data Validation & Verification (DVV) without last-minute Excel chaos, colleges need live transactional ERP data automatically mapped to NAAC’s 7 Criteria and 10 Maturity Attributes.',
    sections: [
      {
        heading: 'Why Manual Excel Compilation Fails NAAC DVV Audits',
        body: 'Most colleges spend 4 to 6 months before an SSR or AQAR submission chasing faculty for lesson plans, attendance registers, slow/fast learner logs, and mentor-mentee records. When DVV queries arrive with a 15-day deadline, mismatched student headcounts across Admission, Accounts, and Exam spreadsheets trigger metric downgrades.',
        bullets: [
          'Criterion 1 (Curricular Aspects): Course files, CBCS syllabus mapping, and academic flexibility proofs.',
          'Criterion 2 (Teaching-Learning & Evaluation): Live Student-Faculty Ratio (SFR), slow/fast learner identification, mentor-mentee ratio, and CO–PO attainment.',
          'Criterion 3 & 5 (Research & Student Progression): Pass percentages, backlog clearance, scholarship ledgers, and alumni progression.',
          'Criterion 6 & 7 (Governance & Best Practices): ERP e-governance proofs across Administration, Finance, Student Admission, and Examination.',
        ],
      },
      {
        heading: 'How TriHub Education ERP Automates NAAC SSR, AQAR & Binary/MBGL',
        body: 'TriHub captures accreditation evidence as a natural byproduct of daily faculty, HOD, and admin operations. IQAC Coordinators export publication-grade NAAC SSR/AQAR/DVV and Binary/MBGL readiness packs in PDF, DOCX, and XLSX in one click — with zero manual re-entry.',
      },
    ],
  },
  {
    slug: 'nba-sar-obe-co-po-attainment-software-india',
    category: 'NBA & OBE',
    title: 'NBA SAR Tier-I vs Tier-II Automation: 1:20 SFR, 1:2:6 Cadre Ratio & 80:20 CO–PO Attainment Guide',
    metaDescription:
      'Learn how engineering colleges automate NBA Tier-I (Autonomous) and Tier-II (Affiliated) SAR criteria, 1:20 SFR, 1:2:6 Professor-Associate-Assistant cadre ratios, and 80:20 CO–PO attainment.',
    readTime: '7 min read',
    publishedAt: '2026-12-23',
    keywords: [
      'NBA accreditation software India',
      'OBE CO PO attainment software',
      'NBA Tier 1 Tier 2 SAR format',
      'AICTE 1:20 SFR calculator',
      '1:2:6 faculty cadre ratio',
    ],
    directAnswer:
      'NBA accreditation for Engineering programmes evaluates 10 Criteria across Tier-I (Autonomous) and Tier-II (Affiliated) institutions, with heavy scoring weight on Criterion 3 (CO–PO/PSO Attainment using 80% Direct + 20% Indirect assessment) and Criterion 5 (1:20 Student-Faculty Ratio and 1:2:6 Cadre Ratio). Automating OBE inside your campus ERP eliminates spreadsheet formula errors across semesters.',
    sections: [
      {
        heading: 'NBA Criterion 3: Automating 80% Direct + 20% Indirect CO–PO Attainment',
        body: 'Every Internal Assessment (IA1/IA2), Practical, and End-Semester Exam question is mapped to Course Outcomes (CO1–CO6) and Bloom’s Taxonomy levels. TriHub automatically computes target-threshold attainment levels (Level 1 / 2 / 3), blends 80% Direct attainment with 20% Course Exit Survey Indirect attainment, and maps the final CO–PO/PSO matrix.',
        bullets: [
          'Supports both NBA Tier-I (Autonomous) and NBA Tier-II (Affiliated University) weightage schemes.',
          'Auto-identifies Action Taken Reports (ATR) for COs falling below target thresholds.',
          'Generates department-level PO/PSO Attainment Consolidation across 3 assessment years (CAY, CAYm1, CAYm2).',
        ],
      },
      {
        heading: 'NBA Criterion 5: Real-Time 1:20 SFR & 1:2:6 Cadre Ratio Compliance',
        body: 'TriHub continuously computes Department SFR (Sanctioned Intake ÷ Regular Faculty) against the 1:20 norm and checks Professor : Associate Professor : Assistant Professor ratios against the 1:2:6 AICTE/NBA cadre benchmark — alerting Principals and HODs months before an NBA peer team visit.',
      },
    ],
  },
  {
    slug: 'digital-course-file-lesson-plan-teaching-diary-erp',
    category: 'Faculty & Academics',
    title: 'How to Generate a 15-Section NBA/NAAC Master Course File & Teaching Diary in 1 Click',
    metaDescription:
      'Replace bulky paper course binders with 1-click digital 15-section NBA/NAAC Master Course Files, Lesson Plans, Teaching Diaries, Slow/Fast Learner lists, and Attendance Detention reports.',
    readTime: '5 min read',
    publishedAt: '2026-12-23',
    keywords: [
      'digital course file ERP',
      'faculty lesson plan software',
      'teaching diary format engineering college',
      'attendance detention report 75 percent',
      'slow and fast learners NAAC report',
    ],
    directAnswer:
      'A complete NBA/NAAC-compliant Faculty Course File contains 15 standardized sections — from Vision/Mission, Academic Calendar, Syllabus, CO–PO Mapping, and Lesson Plan to Teaching Diary, 75% Attendance Consolidation, Slow/Fast Learner Action Plans, and CO Attainment Closure. In TriHub Education ERP, faculty simply mark daily attendance and topic delivery; the ERP compiles the entire formatted PDF & DOCX binder automatically.',
    sections: [
      {
        heading: 'The 15 Standard Sections of an Audit-Ready Master Course File',
        body: 'Instead of asking professors to format Word documents at the end of every semester, TriHub assembles all 15 sections live from transactional academic records:',
        bullets: [
          'Sections 1–5: Institute & Dept Vision/Mission, PEOs/POs/PSOs, Course Syllabus, CO–PO Articulation Matrix, and Planned Lesson Plan.',
          'Sections 6–10: Executed Teaching Diary (Planned vs Actual dates & deviation reasons), Lecture Attendance Register, <75% Detention List, Continuous Assessment Marks, and Question Paper Bloom’s Mapping.',
          'Sections 11–15: Slow & Fast Learner Identification & Remedial Logs, Mentor-Mentee Counselling Records, Course Exit Survey, Direct+Indirect CO–PO Attainment, and HOD/Principal Sign-Off Block.',
        ],
      },
      {
        heading: 'Role-Based Access: Zero Extra Portals to Learn',
        body: 'Faculty export their own Subject Course File, Lesson Plan, Teaching Diary, and Attendance Detention reports right from their existing Faculty portal. HODs export department-wide consolidations and NBA SAR packs from the HOD portal. No separate reporting tool or IT dependency is required.',
      },
    ],
  },
  {
    slug: 'aicte-mandatory-disclosure-annexure-18-format',
    category: 'AICTE & Statutory',
    title: 'AICTE Mandatory Disclosure (Annexure-18): 16-Section Format & Audit-Ready Automation for Engineering Colleges',
    metaDescription:
      'Complete breakdown of AICTE APH Mandatory Disclosure (Annexure-18), NIRF Data Capturing System (DCS), and AISHE DCF-II annual reporting for Indian technical institutes.',
    readTime: '5 min read',
    publishedAt: '2026-12-23',
    keywords: [
      'AICTE mandatory disclosure format Annexure 18',
      'NIRF DCS data software',
      'AISHE DCF II report automation',
      'engineering college statutory compliance ERP',
    ],
    directAnswer:
      'Every AICTE-approved Engineering, Pharmacy, MBA, MCA, and Polytechnic institute must publish an updated 16-Section Mandatory Disclosure (Annexure-18 of the AICTE Approval Process Handbook) on its website every academic year, alongside annual NIRF DCS and AISHE DCF-II submissions.',
    sections: [
      {
        heading: 'What AICTE Annexure-18, NIRF DCS & AISHE DCF-II Require',
        body: 'All three statutory bodies ask for consistent institutional truth across student intake, category-wise enrolment, faculty PhD/cadre profiles, fee structures, library/lab infrastructure, and placement/progression outcomes.',
        bullets: [
          'AICTE Mandatory Disclosure (Ann-18): 16 structured sections including Governance, Programme-wise Intake, Faculty List with PAN/Qualification, Fee & Scholarship details, and LoA/EoA history.',
          'NIRF Data Capturing System (DCS): Sanctioned intake, actual student strength, PhD student & faculty metrics, capital/operational expenditure, and median placement salary.',
          'AISHE DCF-II: Category-wise (SC/ST/OBC/EWS/General & Gender) enrolment, examination pass results, and teaching/non-teaching staff rosters.',
        ],
      },
    ],
  },
  {
    slug: 'autonomous-vs-affiliated-college-erp-india',
    category: 'Campus ERP',
    title: 'Autonomous vs Affiliated College ERP: Admission-to-Leaving-Certificate (LC) & 5-Dept No-Dues Workflow',
    metaDescription:
      'How one dual-mode ERP handles both Affiliated (SPPU, Mumbai, DBATU, Shivaji, VTU) and Autonomous colleges from CAP Admission through Backlog/ATKT, Promotion, 5-Dept No-Dues, and Leaving Certificate.',
    readTime: '6 min read',
    publishedAt: '2026-12-23',
    keywords: [
      'autonomous college ERP India',
      'affiliated college ERP Maharashtra',
      'SPPU DBATU college ERP',
      'leaving certificate no dues ERP',
      'ATKT backlog exam hall ticket software',
    ],
    directAnswer:
      'An Indian college ERP must support both Affiliated colleges (mapping to University PRN, External University Exams, and ATKT/Carry-On rules) and Autonomous institutes (in-house End-Sem Exams, SGPA/CGPA grading, and Grade Cards) without forcing a software migration when a college achieves Autonomy.',
    sections: [
      {
        heading: 'End-to-End Student Lifecycle: Admission to Leaving Certificate (LC)',
        body: 'Many legacy ERPs break down between departments — Admissions uses one tool, Accounts uses Tally, and Exam Cell uses Excel. TriHub connects the entire 4-year student journey in one transactional database:',
        bullets: [
          'Admission & CAP Counselling: Merit list, seat matrix, document verification, and automatic Roll No / PRN & First-Year Fee Demand generation.',
          'Exams, ATKT & Promotion: Attendance eligibility (>=75%), Hall Ticket generation, Internal/External Marks, automatic Backlog sync, SGPA/CGPA computation, and Carry-On / Year-Down promotion rules.',
          '5-Department No-Dues & Leaving Certificate (LC): Hard-gated clearance across Accounts (Fee Demands + Invoices), Library (Issued Books + Fines), Hostel, Labs/Inventory, and Exams — automatically blocking LC issuance until all 5 departments clear and closing the student into Alumni status upon LC generation.',
        ],
      },
    ],
  },
  {
    slug: 'trihub-erp-vs-vmedulife-mastersoft-comparison',
    category: 'Comparison',
    title: 'TriHub ERP vs Legacy College ERPs (MasterSoft, vmedulife, TCS iON): 2026 Comparison & Pricing',
    metaDescription:
      'Transparent comparison of TriHub Education ERP vs MasterSoft, vmedulife, and TCS iON across NAAC/NBA 1-click reports, Affiliated + Autonomous support, 10-day go-live, and transparent per-student pricing.',
    readTime: '5 min read',
    publishedAt: '2026-12-23',
    keywords: [
      'best college ERP India 2026',
      'vmedulife alternative',
      'MasterSoft ERP alternative',
      'college ERP pricing per student India',
      'engineering college ERP Pune Maharashtra',
    ],
    directAnswer:
      'While legacy vendors like MasterSoft, vmedulife, and TCS iON often require 3–6 months of onboarding, separate paid add-ons for OBE/NAAC/NBA, and opaque enterprise quotes, TriHub Education ERP delivers all 26 statutory reports (NAAC, NBA, AICTE, NIRF, AISHE, 15-Section Course Files) + Admission-to-LC automation in a single platform with a 10-day go-live and transparent per-student pricing starting at ₹150/student/year.',
    sections: [
      {
        heading: 'Side-by-Side Comparison for Indian Higher Education Institutes',
        body: 'Evaluate campus ERP platforms on real accreditation output, deployment speed, data ownership, and total cost of ownership:',
      },
    ],
    comparisonTable: {
      headers: ['Capability', 'TriHub Education ERP', 'Legacy Campus ERPs (vmedulife / MasterSoft / TCS iON)'],
      rows: [
        ['Affiliated + Autonomous Dual Mode', 'Built-in toggle (zero migration cost)', 'Often requires separate modules or custom builds'],
        ['26 Statutory Reports (NAAC Binary/MBGL, NBA Tier-I/II, AICTE Ann-18, NIRF, AISHE)', 'Included in core platform (PDF, DOCX, XLSX)', 'Usually sold as expensive add-on modules'],
        ['1-Click 15-Section Master Course File & Teaching Diary', 'Auto-compiled from live attendance & lesson plans', 'Requires manual uploads or partial templates'],
        ['5-Dept No-Dues Hard-Gate for Leaving Certificate (LC)', 'Built-in Accounts + Library + Hostel + Lab + Exam gate', 'Mostly manual sign-off sheets'],
        ['Go-Live Timeline', '10 Days (with 14-day free pilot on your real data)', '3 to 6 months typical implementation'],
        ['Hosting & Data Ownership', 'Managed Cloud OR College Own-Server / On-Premise', 'Mostly vendor lock-in cloud'],
        ['Transparent Pricing', '₹150 – ₹280 / student / year (Founding Partner lock)', 'Opaque quotes + hidden AMC & customization fees'],
      ],
    },
  },
]
