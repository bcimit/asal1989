export const site = {
  name: "Blue & White HR Management Services",
  shortName: "Blue & White",
  description: "HR outsourcing, payroll, recruitment and labour-law compliance for construction, infrastructure and hospitality businesses in Maharashtra and Karnataka.",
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
  officeAddresses: [], // TODO
  socialProfiles: [], // TODO
  clientStatistics: null, // TODO
  testimonials: [], // TODO
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export const locations = [
  { city: "Mumbai", note: "Manpower and HR systems for large infrastructure and hotel projects." },
  { city: "Thane", note: "End-to-end HR for manufacturing units, builders and service providers." },
  { city: "Mangalore", note: "Recruitment and compliance support for construction, port and IT employers." },
  { city: "Udupi", note: "Skilled labour supply and compliance consultancy for local businesses." },
] as const;

export const industries = [
  { name: "Construction", note: "Site workforce hiring, BOCW registration, contractor records and wage registers for multi-site projects." },
  { name: "Infrastructure", note: "Contract labour compliance, CLRA licences and audit-ready documentation for principal employers." },
  { name: "Hospitality", note: "Hotel staffing, shift-based payroll, attendance systems and service-skills training." },
] as const;

export const statutoryCoverage = ["PF", "ESI", "Professional Tax", "LWF", "CLRA", "BOCW", "Factories Act", "Minimum Wages", "Payment of Bonus", "Gratuity"] as const;

export const engagementSteps = [
  { title: "Review", note: "We study your workforce, sites and current filings, and list every compliance gap." },
  { title: "Set up", note: "Registrations, salary structures, registers and HRMS are put in place." },
  { title: "Run monthly", note: "Payroll, challans, returns and records are handled on a fixed calendar." },
  { title: "Report and audit", note: "You get monthly MIS reports and periodic audits, ready for any inspection." },
] as const;

export const reasons = [
  { title: "Senior HR experience", note: "Founded by HR professionals who have spent their careers in construction, infrastructure and hospitality." },
  { title: "Industry focus", note: "Solutions built for site-based, shift-based and contractor-heavy workforces." },
  { title: "Personal service", note: "A named consultant who knows your business, not a ticket queue." },
  { title: "Technology integration", note: "HRMS and digital tools that cut paperwork and give you live data." },
  { title: "Regional coverage", note: "On-the-ground knowledge of labour markets in Maharashtra and Karnataka." },
] as const;
