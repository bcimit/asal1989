export const services = [
  {
    slug: "hr-compliance",
    legacyId: "HR-compliance-and-statutory-services",
    title: "HR Compliance & Statutory",
    summary: "Stay audit-ready with statutory filings, compliance documentation and clear processes for managing your workforce.",
    details: ["PF, ESI, PT and LWF registrations and filings", "Factory, BOCW and contract labour compliance support", "Statutory registers, returns and audit reports", "HR policy drafting and government liaison"],
  },
  {
    slug: "payroll-management",
    legacyId: "payroll-management",
    title: "Payroll Management",
    summary: "Run payroll with a clear process for salary calculations, statutory deductions, payslips and settlements.",
    details: ["Monthly salary processing and payslip generation", "TDS, bonus, gratuity and leave encashment", "Full and final settlement", "Salary structuring and employee self-service support"],
  },
  {
    slug: "recruitment-staffing",
    legacyId: "recruitment-and-staffing-solutions",
    title: "Recruitment & Staffing",
    summary: "Find the people you need, from skilled site staff to experienced managers.",
    details: ["Skilled and semi-skilled workforce supply", "Permanent, temporary and contractual staffing", "Campus recruitment and bulk hiring", "Pre-employment verification and reference checks"],
  },
  {
    slug: "training-development",
    legacyId: "training-and-development",
    title: "Training & Development",
    summary: "Help employees build practical skills through induction, safety, compliance and leadership training.",
    details: ["Induction and onboarding programmes", "Leadership development and soft-skills training", "Site safety and skill-based training", "Training needs analysis and learning management support"],
  },
  {
    slug: "hrms-software",
    legacyId: "HRMS-software-and-digital-tools",
    title: "HRMS Software & Digital Tools",
    summary: "Bring employee records, leave and attendance into a simpler digital workflow.",
    details: ["Digital HR system setup and implementation support", "Attendance and leave management", "Employee self-service portals", "Employee records and reporting"],
  },
  {
    slug: "contract-labour-management",
    legacyId: "contract-labour-management-services",
    title: "Contract Labour Management",
    summary: "Keep contractor records organised and manage deployment, documentation and compliance across sites.",
    details: ["Contractor registration and documentation", "Workforce deployment and attendance records", "Contract labour registers, licences and compliance support", "Contractor audits and reporting"],
  },
  {
    slug: "hr-consultancy",
    legacyId: "HR-consultancy-and-advisory",
    title: "HR Consultancy & Advisory",
    summary: "Get practical advice on workforce planning, HR policies and day-to-day people decisions.",
    details: ["HR policy development and review", "Workforce planning and organisation design", "Employee engagement and performance management", "HR process audits and advisory"],
  },
  {
    slug: "hr-outsourcing",
    legacyId: "end-to-end-HR-outsourcing",
    title: "End-to-End HR Outsourcing",
    summary: "Work with one HR partner across recruitment, onboarding, payroll and ongoing employee administration.",
    details: ["Employee lifecycle support", "HR documentation and records management", "Payroll, attendance and statutory compliance", "Ongoing HR operations and reporting"],
  },
].map((service, index) => ({
  ...service,
  image: `/images/service-${index + 1}.webp`,
}));

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
