# D V Consultancy — Phase 1: Discovery, Research & System Architecture

> **Status:** Draft v1.0 (Pre-Owner Verification)  
> **Location:** 618, Pushpa Apartment, Near Khobragade Hospital, Indora Square, Kamptee Road, Nagpur, Maharashtra, India *(PIN code, phone, email, and operating hours pending owner confirmation — public listings show 440017, to be verified).*

---

## 1. Competitor & Market Landscape

### 1.1 National & Global Recruitment Platforms
| Platform | Core Strength | Key Limitations / Gaps | Opportunity for D V Consultancy |
| :--- | :--- | :--- | :--- |
| **Naukri** | Massive resume database, deep enterprise ATS adoption | Cluttered UI, spammy third-party calls, paid visibility bias | Clean, verified-only listings; human-curated + AI-assisted matching without spam |
| **LinkedIn Jobs** | Professional identity graph, employer branding | Weak for blue/grey-collar, Tier-2/3 local Nagpur roles, and Gulf/overseas trade hiring | Combine LinkedIn-grade profile clarity with local Nagpur & international manpower accessibility |
| **Indeed** | Fast search, clean aggregator UX | High volume of expired/ghost postings, minimal local verification | Strict vacancy lifecycle (auto-expiry, employer verification, human moderation) |
| **Foundit / Glassdoor** | Salary insights, company reviews | Low hyper-local coverage in Central India (MIHAN, Butibori, Hingna) | Verified regional employer profiles and transparent role expectations |
| **Apna / WorkIndia** | Mobile-first, vernacular-friendly, local blue/grey-collar focus | Limited white-collar, career counselling, or overseas education/placement support | Unified ecosystem: local Nagpur trades & corporate roles + career counselling + overseas guidance |
| **Internshala** | Strong student/fresher funnel, structured internships | Ends at early-career; no long-term consultancy or overseas pathway | Full lifecycle support from fresher counselling to mid-career & international placement |

### 1.2 Nagpur Local Market Landscape
Nagpur is a rapidly growing Central Indian hub driven by **MIHAN (Multi-modal International Cargo Hub and Airport at Nagpur)**, **Butibori & Hingna MIDC** industrial corridors, IT/ITES parks, logistics, healthcare, and education.
- **Local Manpower & Placement Agencies** (e.g., Ignire Recruitment, Place Assured Consultants, Career Choice Solution, CP HR Services, Implace International): Mostly rely on offline walk-ins, WhatsApp forwards, and static Justdial/IndiaMART listings. Candidate tracking is manual (spreadsheets), and job seekers lack transparency on application status.
- **Overseas Education & Placement** (e.g., IDP, KC Overseas, GeeBee, Shah Overseas): Strong in study-abroad, but disconnected from domestic placement and skilled manpower recruitment.
- **D V Consultancy's Differentiator:** Bridge **local trust & personal counselling** (Indora Square, Nagpur) with **enterprise-grade recruitment technology**, verified employers, transparent ATS tracking, and a clear, compliant separation between **Overseas Recruitment** and **Overseas Education Guidance**.

---

## 2. Target Audiences & User Personas

### Persona A: Local & Regional Job Seeker ("Rohan", 24, Nagpur)
- **Background:** B.Com / B.Tech or Diploma graduate from Nagpur/Vidarbha looking for verified corporate, IT, logistics, or industrial roles in Nagpur, Pune, or Mumbai.
- **Pain Points:** Fake job listings, unanswered applications, unclear salary/shift details, pay-for-job scams.
- **Needs:** Mobile-first job search, WhatsApp/email status updates, resume feedback, interview prep, and option to visit/book counselling at D V Consultancy.

### Persona B: Overseas Aspirant ("Ayesha", 27, Skilled Technician / Healthcare / Graduate)
- **Background:** Looking for legitimate Gulf/European employment OR Master's study abroad guidance.
- **Pain Points:** Confusing visa rules, unverified agents, mixing up education vs. work visas.
- **Needs:** Country-by-country eligibility clarity, official government/MEA resource links, document checklist, transparent counselling booking (no false guarantees).

### Persona C: Regional Employer / HR Manager ("Vikram", 38, Butibori / MIHAN SME)
- **Background:** Needs 5–50 vetted candidates across operations, sales, accounts, or engineering without paying bloated agency retainers.
- **Pain Points:** Flooded with irrelevant CVs on mass portals; needs pre-screened local talent.
- **Needs:** Verified company badge, simple job posting, shortlisted candidate pipeline, interview scheduling, and consultancy-assisted screening.

### Persona D: Internal Recruiter / Counsellor ("Priya", D V Consultancy Team)
- **Background:** Manages walk-in candidates, employer requirements, counselling notes, and interview coordination.
- **Pain Points:** Scattered Excel sheets and WhatsApp chats.
- **Needs:** Unified Consultancy Management System (CMS) with candidate-employer matching, follow-up reminders, and placement pipeline tracking.

---

## 3. Core User Journeys

1. **Candidate Journey:**  
   `3D Brand Intro (skippable)` → `Intelligent Job Search` → `Job Detail` → `Register / Email Verify` → `Profile & Resume Upload (Private by Default)` → `1-Click Apply` → `Real-time Status Tracking & Interview Schedule` → `AI Career Assistant (Resume/Skill Gap/Prep)`
2. **Employer Journey:**  
   `Employer Landing` → `Register & Submit Business Docs` → `Admin Verification Approval` → `Post Job (Pending Moderation)` → `Job Live` → `Review Applicants / Shortlist` → `Schedule Interviews` → `Hire & Close`
3. **Consultancy & Admin Journey:**  
   `RBAC Login` → `Verify Employers & Moderate Jobs` → `Manage Walk-in / Online Enquiries` → `Log Counselling Sessions` → `Match Candidates to Vacancies` → `Audit Logs & Analytics`

---

## 4. Information Architecture (IA)

```text
/                         → Immersive 3D Intro + Home (Search, Featured Jobs, Categories, Services, Why DV)
/jobs                     → Job Discovery (Multi-facet filters, sorting, pagination, saved searches)
/jobs/[slug]              → Job Detail (Structured JobPosting JSON-LD, Apply, Save, Similar Jobs)
/overseas                 → Overseas Hub (Employment vs. Education clearly separated, Country guides, Enquiry)
/ai-assistant             → AI Career Intelligence (Resume Analyzer, Skill Gap, Roadmap, Interview Prep)
/services                 → Candidate Services & Employer Recruitment Solutions
/about                    → About D V Consultancy (Nagpur heritage, verified address, transparency pledge)
/contact                  → Contact & Counselling Enquiry Form (with DPDP consent)
/auth/login | /register   → Unified Auth (Candidate / Employer / Staff)
/dashboard/candidate      → Job Seeker Portal (Profile, Resume, Applications, Saved, Interviews, Privacy/Delete)
/dashboard/employer       → Employer Portal (Verification, Jobs, Applicants, Shortlists, Interviews, Analytics)
/dashboard/recruiter      → Recruiter & Consultancy Management System (Candidates, Counselling, Matching, Pipeline)
/dashboard/admin          → Admin Panel (RBAC, Approvals, Moderation, Enquiries, CMS, Audit Logs)
/legal/privacy | /terms   → DPDP Act 2023 compliant Privacy Policy, Consent & Terms
```

---

## 5. Technical & Security Architecture

- **Architecture Pattern:** Modular Monolith on **Next.js (App Router) + TypeScript**.
- **Database & Auth:** **PostgreSQL (Supabase)** with **Row Level Security (RLS)** on all sensitive tables, **Supabase Auth** for JWT sessions, and **Supabase Storage** (private buckets with signed URLs) for resumes and verification documents.
- **AI Layer:** Server-side **OpenAI API** with Zod-validated **Structured Outputs** — strictly grounded in candidate/job data, zero fabricated claims, human-in-the-loop review before publishing.
- **Security & DPDP Compliance:**
  - Server-side RBAC (`candidate`, `employer`, `recruiter`, `admin`, `super_admin`) enforced in API routes + PostgreSQL RLS.
  - Candidate resumes and PII are **never** publicly accessible; only employers with an active application (or authorized recruiters) receive time-limited signed URLs.
  - Explicit consent records (`consent_records`) for data processing, WhatsApp/email alerts, and account deletion requests.
  - Input validation via Zod, rate limiting on auth/AI/enquiry endpoints, strict file MIME/size validation on uploads, and immutable `audit_logs`.
