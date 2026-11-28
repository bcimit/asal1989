export const site = {
  name: "Blue & White HR Management Services",
  shortName: "Blue & White",
  description: "HR outsourcing, payroll and labour-law compliance for construction, infrastructure and hospitality businesses in Maharashtra and Karnataka.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://blueandwhite.co.in",
  email: "info@blueandwhite.co.in",
  phone: { label: "+91 74069 73010", href: "tel:+917406973010" },
  whatsapp: { label: "+91 97696 97211", href: "https://wa.me/919769697211" },
  hours: "10:00 am – 7:00 pm",
  cities: ["Mumbai", "Thane", "Mangalore", "Udupi"],
  // Confirm these facts with the business before displaying them.
  yearsOfExperience: null, // TODO_YEARS
  workingDays: null, // TODO
  legalEntity: null, // TODO
  gstin: null, // TODO
  officeAddresses: [], // TODO — confirm exact addresses before showing office pins.
  socialProfiles: [], // TODO
  clientStatistics: null, // TODO
  // Carried over verbatim from the live site (blueandwhite.co.in). Confirm these
  // are real, current clients before relaunch, and ask permission to use their names.
  testimonials: [
    { quote: "Blue & White helped us streamline contractor compliance and manpower documentation across multiple sites. Their HR files are audit-ready, and their field support is unmatched.", name: "Project Head", company: "Infrastructure Firm", city: "Mumbai" },
    { quote: "From payroll to safety training, their HR team is responsive and knowledgeable. We've reduced absenteeism and improved site discipline.", name: "Admin Manager", company: "Builder", city: "Mangalore" },
    { quote: "Their HRMS system is simple and effective. Our leave and attendance tracking is now smooth and digital.", name: "HR Head", company: "Hospitality Group", city: "Thane" },
  ],
} as const;

// Team roster from the live site. The two old pages disagreed on the top title
// (home said "Director – HRM & Compliance", About said "General Manager") —
// confirm which is correct before relaunch.
export const team = [
  { role: "General Manager", note: "Leads the HR practice and client relationships." },
  { role: "HR Officers", note: "Day-to-day HR operations and employee queries." },
  { role: "Payroll Officers", note: "Monthly payroll processing and payslips." },
  { role: "Compliance Officers", note: "Statutory filings and labour-law audits." },
  { role: "Accounts Officer", note: "Invoicing and financial reconciliation." },
] as const;

// From the old homepage's "Contact us today to..." section.
export const valueProps = [
  "Hire qualified manpower quickly",
  "Improve compliance with labour laws",
  "Get HR documents, forms and files prepared professionally",
  "Conduct workplace audits, training and reviews",
] as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export const locations = [
  { city: "Mumbai", state: "Maharashtra", note: "Infrastructure and hotel projects." },
  { city: "Thane", state: "Maharashtra", note: "Manufacturing and builders." },
  { city: "Mangalore", state: "Karnataka", note: "Construction and IT employers." },
  { city: "Udupi", state: "Karnataka", note: "Local and traditional industries." },
] as const;

export const industries = [
  { name: "Construction", note: "Site hiring, BOCW registration, wage registers." },
  { name: "Infrastructure", note: "CLRA licences and contractor compliance." },
  { name: "Hospitality", note: "Shift payroll and staffing." },
] as const;

export const statutoryCoverage = ["PF", "ESI", "Professional Tax", "LWF", "CLRA", "BOCW", "Factories Act", "Minimum Wages", "Payment of Bonus", "Gratuity"] as const;

export const engagementSteps = [
  { title: "Review", note: "We audit your workforce and filings." },
  { title: "Set up", note: "Registrations, payroll and HRMS go live." },
  { title: "Run monthly", note: "Payroll, returns and records, on schedule." },
  { title: "Report", note: "Monthly MIS, always audit-ready." },
] as const;

export const reasons = [
  { title: "Senior HR experience", note: "30+ years in construction and hospitality HR." },
  { title: "Industry focus", note: "Built for site-based workforces." },
  { title: "Personal service", note: "One named consultant, not a queue." },
  { title: "Technology", note: "HRMS tools, less paperwork." },
  { title: "Regional coverage", note: "Local knowledge, Maharashtra to Karnataka." },
] as const;
