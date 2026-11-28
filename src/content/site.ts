export const site = {
  name: "Blue & White HR Management Services",
  shortName: "Blue & White",
  description: "HR outsourcing, payroll, recruitment and statutory compliance services for businesses in Maharashtra and Karnataka.",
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
