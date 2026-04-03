export const SITE_CONFIG = {
  name: "Premura",
  tagline: "We Build Your Call Center. You Close the Deals.",
  email: "info@premura.org",
  phone: "(888) 555-0142",
  url: "https://premura.io",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Solar", href: "/solar" },
  { label: "Roofing", href: "/roofing" },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
] as const;

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/company/premura" },
  { label: "Twitter", href: "https://twitter.com/premura_io" },
] as const;

export const CTA_STRATEGY = {
  awareness: { text: "See How It Works", href: "/how-it-works" },
  consideration: { text: "Get a Free Lead Audit", href: "/contact" },
  decision: { text: "Book a Strategy Call", href: "/contact" },
  proof: { text: "View Results", href: "/about" },
} as const;
