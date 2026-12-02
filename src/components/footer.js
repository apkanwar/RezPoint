import Link from "next/link";
import { CONTACT_EMAIL, LOCATION, OPERATOR } from "@/docs/legal";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Request a Quote" },
  { href: "/privacy", label: "Privacy Policy" },
];

// Who runs the site and how to reach us, on every page.
export default function SiteFooter() {
  return (
    <footer className="border-t border-black/[0.07] font-dText text-[13px] text-[#3a4a6b]">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-14">
        <div>
          <p>
            © {new Date().getFullYear()} {OPERATOR} · {LOCATION}
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 hover:text-eazy-main-100">
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="font-medium hover:text-eazy-main-100">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
