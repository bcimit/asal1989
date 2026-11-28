export const services = ([
  {
    slug: "hr-compliance",
    legacyId: "HR-compliance-and-statutory-services",
    title: "HR Compliance & Statutory",
    summary: "Registrations, monthly filings, registers and labour-law audits, so your business stays inspection-ready.",
    intro: "Labour laws change often and the penalties for missed filings add up quickly. We take ownership of your statutory calendar, maintain the registers inspectors ask for, and keep every return on time across PF, ESI, PT, LWF and the labour codes that apply to your sites.",
    details: [
      "PF, ESI, PT and LWF registrations and monthly filings",
      "Factories Act, BOCW Act and CLRA compliance",
      "Monthly and annual returns submission",
      "Statutory registers, notices and display requirements",
      "Labour-law audit reports with corrective action plans",
      "HR policy drafting in line with current law",
      "Liaison with government departments and inspectors",
    ],
  },
  {
    slug: "payroll-management",
    legacyId: "payroll-management",
    title: "Payroll Management",
    summary: "Accurate monthly salaries, statutory deductions, payslips and full-and-final settlements.",
    intro: "We run your payroll every month with the same checks each time: attendance in, statutory deductions applied, payslips out and challans ready. Your employees are paid correctly and your finance team gets reports it can reconcile.",
    details: [
      "Monthly salary processing from attendance data",
      "TDS, bonus, gratuity and leave encashment",
      "Payslip generation and employee self-service access",
      "Full-and-final settlement on exit",
      "Minimum Wages Act compliance checks",
      "Salary structuring and cost-to-company planning",
    ],
  },
  {
    slug: "recruitment-staffing",
    legacyId: "recruitment-and-staffing-solutions",
    title: "Recruitment & Staffing",
    summary: "Skilled, semi-skilled and managerial hiring for construction, infrastructure and hotel businesses.",
    intro: "From a single site engineer to a full crew for a new project, we source, screen and verify candidates so you get the right people at the right time, on permanent, contract or temporary terms.",
    details: [
      "Skilled and semi-skilled workforce supply",
      "Permanent staffing for construction and hotel industries",
      "Technical and non-technical manpower",
      "Campus recruitment and bulk hiring drives",
      "Pre-employment verification and reference checks",
      "Temporary and contractual staffing",
    ],
  },
  {
    slug: "training-development",
    legacyId: "training-and-development",
    title: "Training & Development",
    summary: "Induction, site safety, compliance and leadership programmes designed around your workforce.",
    intro: "We design and deliver practical training that fits how your teams actually work, from first-day induction on a site to leadership programmes for supervisors and managers.",
    details: [
      "Induction and onboarding programmes",
      "Safety and skill-based training for engineers and foremen",
      "HR and compliance awareness training",
      "Leadership development for supervisors and managers",
      "Training needs analysis (TNA)",
      "Learning management system (LMS) integration",
    ],
  },
  {
    slug: "hrms-software",
    legacyId: "HRMS-software-and-digital-tools",
    title: "HRMS Software & Digital Tools",
    summary: "Set-up and support for digital attendance, leave, employee self-service and HR reporting.",
    intro: "Move employee records, attendance and leave out of spreadsheets. We implement and support proven HRMS platforms and configure them around your sites, shifts and approval chains.",
    details: [
      "HRMS implementation (greytHR, EliteHR and similar platforms)",
      "Time and attendance tracking",
      "Leave management workflows",
      "Employee self-service (ESS) set-up",
      "MIS reports and HR analytics",
    ],
  },
  {
    slug: "contract-labour-management",
    legacyId: "contract-labour-management-services",
    title: "Contract Labour Management",
    summary: "Contractor documentation, wage registers and audit readiness for third-party workforces.",
    intro: "As principal employer you share liability for your contractors' workers. We verify contractor documentation, maintain the records the law requires and keep every site ready for inspection.",
    details: [
      "Contractor documentation verification",
      "Workmen compensation and insurance compliance",
      "Muster roll and wage register maintenance",
      "On-site inspections and audit readiness",
      "CLRA licences and liaison with licensing authorities",
    ],
  },
  {
    slug: "hr-consultancy",
    legacyId: "HR-consultancy-and-advisory",
    title: "HR Consultancy & Advisory",
    summary: "HR department set-up, performance systems, succession planning and engagement frameworks.",
    intro: "Senior HR advice when you need to build or reshape your people function: structure, policies, performance management and the frameworks that help good people stay.",
    details: [
      "HR department set-up and restructuring",
      "Performance management systems (PMS)",
      "Succession planning and role mapping",
      "Organisation culture building",
      "Employee engagement frameworks",
    ],
  },
  {
    slug: "hr-outsourcing",
    legacyId: "end-to-end-HR-outsourcing",
    title: "End-to-End HR Outsourcing",
    summary: "A complete outsourced HR function, from onboarding to exit, run by our team.",
    intro: "Focus on your core business while we run HR for you. One accountable team handles onboarding, records, payroll, compliance and employee queries, with clear monthly reporting.",
    details: [
      "Onboarding, documentation and employee records",
      "Payroll, attendance and statutory compliance",
      "Employee helpdesk and query resolution",
      "Exit management and full-and-final settlements",
      "Monthly HR MIS reporting",
    ],
  },
] as const).map((service, index) => ({
  ...service,
  image: `/images/service-${index + 1}.webp`,
}));

export type Service = (typeof services)[number];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
