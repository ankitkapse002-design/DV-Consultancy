export const BUSINESS_INFO = {
  name: "D V Consultancy",
  tagline: "Connecting Ambition With Opportunity.",
  verificationNote:
    "Official PIN code, direct telephone, email address, and operating hours are subject to final confirmation by the business owner.",
  address: {
    line1: "618, Pushpa Apartment, Near Khobragade Hospital",
    line2: "Indora Square, Kamptee Road",
    city: "Nagpur",
    state: "Maharashtra",
    country: "India",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=Pushpa+Apartment+Indora+Square+Kamptee+Road+Nagpur+Maharashtra",
  },
  // Verified via environment variables when confirmed by owner; never invent dummy numbers.
  contact: {
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || null,
    whatsapp: process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || null,
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || null,
    hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || null,
  },
  services: [
    {
      index: "01",
      title: "Domestic Recruitment",
      summary:
        "Connecting qualified freshers and experienced professionals with verified employers across Nagpur, Vidarbha, and major Indian industrial and corporate hubs.",
      focus: "Local & Pan-India Hiring",
    },
    {
      index: "02",
      title: "Manpower Placement",
      summary:
        "Structured staffing support for operational, technical, administrative, and supervisory roles tailored to each organization's workforce requirements.",
      focus: "Operational & Skilled Staffing",
    },
    {
      index: "03",
      title: "Overseas Recruitment Guidance",
      summary:
        "Transparent orientation on international employment pathways, credential readiness, and official documentation checks through authorized channels.",
      focus: "International Pathways",
    },
    {
      index: "04",
      title: "Career Counselling",
      summary:
        "One-on-one discussions to evaluate educational background, career transitions, realistic role alignment, and long-term growth direction.",
      focus: "Individual Clarity",
    },
    {
      index: "05",
      title: "Resume & Interview Assistance",
      summary:
        "Practical refinement of curriculum vitae structure, role-specific positioning, and mock interview preparation so candidates present their true strengths.",
      focus: "Candidate Readiness",
    },
    {
      index: "06",
      title: "Overseas Education Guidance",
      summary:
        "Dedicated academic counselling for students exploring international universities, program selection, documentation checklists, and official application timelines.",
      focus: "Study Abroad Advisory",
    },
  ],
  industries: [
    { name: "IT & Technology", detail: "Software, support, systems & digital operations" },
    { name: "Banking & Finance", detail: "Accounts, credit, operations & financial services" },
    { name: "Healthcare", detail: "Clinical support, hospital administration & pharma" },
    { name: "Manufacturing", detail: "Production, quality, plant operations & supply chain" },
    { name: "Engineering", detail: "Mechanical, electrical, civil & site supervision" },
    { name: "BPO & Customer Support", detail: "Voice, non-voice, client service & back-office" },
    { name: "Sales & Marketing", detail: "B2B, retail, field sales & business development" },
    { name: "Administration", detail: "Office coordination, HR support & executive operations" },
  ],
  whyChooseUs: [
    {
      title: "Personalized Recruitment Assistance",
      detail: "Every candidate and employer requirement is reviewed individually rather than routed through automated bulk blasting.",
    },
    {
      title: "Understanding Candidate Requirements",
      detail: "We listen to skills, location constraints, and career stage before recommending suitable roles.",
    },
    {
      title: "Multiple Industry Exposure",
      detail: "Cross-sector familiarity across Nagpur's industrial belts, corporate offices, healthcare, and service sectors.",
    },
    {
      title: "Dedicated Career Guidance",
      detail: "Constructive support on resumes, interview readiness, and realistic career planning.",
    },
    {
      title: "Employer & Candidate Coordination",
      detail: "Clear scheduling, expectation alignment, and timely follow-up between both sides.",
    },
    {
      title: "Professional Communication",
      detail: "Honest updates without inflated promises, fabricated numbers, or misleading assurances.",
    },
  ],
  approach: [
    {
      step: "01",
      title: "Understand",
      description:
        "We begin by listening closely — evaluating the candidate's true capabilities and aspirations, or the employer's exact operational role requirements.",
    },
    {
      step: "02",
      title: "Connect",
      description:
        "We bridge genuine talent with verified organizational needs across domestic, industrial, and authorized international channels.",
    },
    {
      step: "03",
      title: "Guide",
      description:
        "We prepare candidates through structured resume refinement, interview readiness, and transparent documentation clarity.",
    },
    {
      step: "04",
      title: "Progress",
      description:
        "We coordinate interviews, feedback, and onboarding milestones to support lasting professional growth.",
    },
  ],
} as const;
