export const services = ([
  {
    slug: "hr-compliance",
    legacyId: "HR-compliance-and-statutory-services",
    title: "HR Compliance & Statutory",
    summary: "Registrations, monthly filings, registers and labour-law audits, so your business stays inspection-ready.",
    intro: "We own your statutory calendar and keep every filing and register inspection-ready.",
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
    intro: "Accurate monthly payroll, run the same way every time, with reports finance can reconcile.",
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
    intro: "Sourced, screened and verified workforce, from a single hire to a full site crew.",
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
    intro: "Practical training for your teams, from first-day induction to supervisor leadership.",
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
    intro: "Move attendance, leave and records out of spreadsheets and into one HRMS.",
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
    intro: "Contractor documentation and wage registers, kept inspection-ready at every site.",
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
    intro: "Senior HR advice on structure, policy and the systems that keep good people.",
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
    intro: "One accountable team runs your whole HR function, end to end.",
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
