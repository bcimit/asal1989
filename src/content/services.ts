export const services = ([
  {
    slug: "hr-compliance",
    legacyId: "HR-compliance-and-statutory-services",
    title: "HR Compliance & Statutory",
    summary: "Statutory filings, records and audit support.",
    details: ["PF, ESI, PT and LWF registrations and filings", "Factory, BOCW and contract labour compliance support", "Statutory registers, returns and audit reports", "HR policy drafting and government liaison"],
  },
  {
    slug: "payroll-management",
    legacyId: "payroll-management",
    title: "Payroll Management",
    summary: "Salaries, deductions, payslips and settlements.",
    details: ["Monthly salary processing and payslip generation", "TDS, bonus, gratuity and leave encashment", "Full and final settlement", "Salary structuring and employee self-service support"],
  },
  {
    slug: "recruitment-staffing",
    legacyId: "recruitment-and-staffing-solutions",
    title: "Recruitment & Staffing",
    summary: "Hiring for site staff and management roles.",
    details: ["Skilled and semi-skilled workforce supply", "Permanent, temporary and contractual staffing", "Campus recruitment and bulk hiring", "Pre-employment verification and reference checks"],
  },
  {
    slug: "training-development",
    legacyId: "training-and-development",
    title: "Training & Development",
    summary: "Induction, safety, compliance and leadership training.",
    details: ["Induction and onboarding programmes", "Leadership development and soft-skills training", "Site safety and skill-based training", "Training needs analysis and learning management support"],
  },
  {
    slug: "hrms-software",
    legacyId: "HRMS-software-and-digital-tools",
    title: "HRMS Software & Digital Tools",
    summary: "Digital employee records, leave and attendance.",
    details: ["Digital HR system setup and implementation support", "Attendance and leave management", "Employee self-service portals", "Employee records and reporting"],
  },
  {
    slug: "contract-labour-management",
    legacyId: "contract-labour-management-services",
    title: "Contract Labour Management",
    summary: "Contractor records, deployment and compliance.",
    details: ["Contractor registration and documentation", "Workforce deployment and attendance records", "Contract labour registers, licences and compliance support", "Contractor audits and reporting"],
  },
  {
    slug: "hr-consultancy",
    legacyId: "HR-consultancy-and-advisory",
    title: "HR Consultancy & Advisory",
    summary: "Advice on workforce planning, policies and performance.",
    details: ["HR policy development and review", "Workforce planning and organisation design", "Employee engagement and performance management", "HR process audits and advisory"],
  },
  {
    slug: "hr-outsourcing",
    legacyId: "end-to-end-HR-outsourcing",
    title: "End-to-End HR Outsourcing",
    summary: "HR administration from recruitment to payroll.",
    details: ["Employee lifecycle support", "HR documentation and records management", "Payroll, attendance and statutory compliance", "Ongoing HR operations and reporting"],
  },
] as const).map((service, index) => ({
  ...service,
  image: `/images/service-${index + 1}.webp`,
}));

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
