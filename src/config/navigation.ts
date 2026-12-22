export interface NavLink {
  href: string;
  label: string;
}

export const mainLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Specialists" },
  { href: "/clinics", label: "Clinics & Departments" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/assistant", label: "AI Health Assistant" },
];

export const companyLinks: NavLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
