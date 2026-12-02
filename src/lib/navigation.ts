export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const siteConfig = {
  name: "Digital Wilderness",
  email: "info@dwlabs2.com",
  phone: "+254791165995",
  status: "Open for new projects",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Studio",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/process" },
      { label: "Team", href: "/team" },
    ],
  },
  // These scroll to sections on the home page until their own pages exist.
  { label: "Work", href: "/#work" },
  { label: "Journal", href: "/#journal" },
  { label: "Contact", href: "/#contact" },
];
