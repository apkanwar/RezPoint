import { ArrowRight } from "lucide-react";

export const FEATURES = [
  {
    id: "f-audience",
    emoji: "🏪",
    title: "Who I Help",
    desc: "Small businesses that need a first website, a redesign, or a better way to turn visitors into leads.",
    tag: "Audience",
    bgColor: "#eff6ff",
  },
  {
    id: "f-build",
    emoji: "🧩",
    title: "What I Build",
    desc: "Business websites, landing pages, lead forms, and booking or intake flows tailored to your services.",
    tag: "Service",
    bgColor: "#e6fffb",
  },
  {
    id: "f-result",
    emoji: "📈",
    title: "What You Get",
    desc: "A polished website that looks professional, works on mobile, and makes it easier for customers to contact you.",
    tag: "Outcome",
    bgColor: "#f3e8ff",
  },
];

export const STATS = [
  { id: "starter", value: "$1K", label: "Starter websites" },
  { id: "business", value: "$3K", label: "Business websites" },
  { id: "growth", value: "$5K", label: "Growth builds" },
];

export const TECH = [
  "Small Business Websites",
  "Landing Pages",
  "Website Redesigns",
  "Lead Forms",
  "Booking Flows",
  "Mobile Optimization",
  "Basic SEO Setup",
];

export const HERO_STATUS = { status: "Open for new projects", location: "Toronto, Canada", accentColor: "#16c76e" };

export const HEADLINE = {
  lines: ["Websites for", "small businesses", "that bring leads."],
  accentWord: "small businesses",
  cursiveWord: "leads",
  subheading:
    "I help small businesses launch or redesign websites that look credible, work on every screen, and make it easier for customers to reach out for quotes and bookings.",
  primaryCta: { label: "Request a Quote", href: "/contact", icon: <ArrowRight size={16} /> },
  secondaryCta: { label: "See Pricing", href: "/pricing" },
};

export const NAV_ITEMS = {
  brand: { name: "Rez", accentText: "Point", accent: "#0099FF", logo: "/logo.png" },
  links: [
    { id: "projects", label: "Projects", href: "/projects" },
    { id: "pricing", label: "Pricing", href: "/pricing" },
  ],
  submenu: [],
  cta: [
    { label: "Request a Quote", href: "/contact", background: "#0099FF" },
  ]
};
