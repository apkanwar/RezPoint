import { ArrowRight, PanelTop, PanelBottom, SlidersHorizontal, FormInput } from "lucide-react";

export const FEATURES = [
  { id: "f-core", emoji: "⚡", title: "Full-Stack Development", desc: "React, Next.js, Node.js & more. We own every layer from database to UI.", tag: "Core", bgColor: "#eff6ff" },
  { id: "f-design", emoji: "🎨", title: "UI / UX Design Systems", desc: "Production-ready component libraries and design systems built to scale.", tag: "Design", bgColor: "#e6fffb" },
  { id: "f-devops", emoji: "🚀", title: "Scalable Deployment", desc: "Cloud infrastructure, CI/CD pipelines and performance optimization.", tag: "DevOps", bgColor: "#f3e8ff" }
];

export const STATS = [
  { id: "years", value: "3+", label: "Years Active" },
  { id: "projects", value: "20+", label: "Projects Built" },
  { id: "focus", value: "100%", label: "Client Focus" }
];

export const TECH = ["Next.js", "JavaScript", "TypeScript", "Node.js", "Tailwind CSS", "Firebase", "AWS", "Docker", "LLMs", "Swift"];

export const HERO_STATUS = { status: "Available", location: "Toronto, Canada", accentColor: "#16c76e" };

export const HEADLINE = {
  lines: ["We build", "software that", "works for you."],
  accentWord: "software",
  cursiveWord: "works",
  subheading: "RezPoint delivers end-to-end software development solutions for businesses ready to scale — from product architecture to polished UI that your users will love.",
  primaryCta: { label: "View Our Work", href: "/projects", icon: <ArrowRight size={16} /> }
};

export const SUBMENU_ITEMS = [
  { id: "navbars", label: "Navbars", desc: "Navigation bar components", href: "/navbar", icon: <PanelTop size={14} /> },
  { id: "footers", label: "Footers", desc: "Footer section components", href: "/footer", icon: <PanelBottom size={14} /> },
  { id: "sliders", label: "Sliders", desc: "Carousel & slide components", href: "/sliders", icon: <SlidersHorizontal size={14} /> },
  { id: "inputs", label: "Inputs", desc: "Form fields & input elements", href: "/inputs", icon: <FormInput size={14} /> }
];

export const NAV_ITEMS = {
  brand: { name: "Rez", accentText: 'Point', accent: "#0099FF", logo: '/logo.png' },
  links: [
    { id: "projects", label: "Projects", href: "/projects" }
  ],
  submenu: [
    { label: "UI Components", items: SUBMENU_ITEMS }
  ],
  cta: [
    { label: "Get in Touch", href: "/contact", background: "#0099FF" },
  ]
}
