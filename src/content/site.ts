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
  { city: "Mumbai", note: "Infrastructure and hotel projects." },
  { city: "Thane", note: "Manufacturing and builders." },
  { city: "Mangalore", note: "Construction and IT employers." },
  { city: "Udupi", note: "Local and traditional industries." },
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
