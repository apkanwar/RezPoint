import Link from "next/link";
import { CONTACT_EMAIL, LOCATION, OPERATOR } from "@/docs/legal";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Request a quote" },
  { href: "/privacy", label: "Privacy" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto grid max-w-page gap-6 px-5 py-10 text-sm text-muted sm:px-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-headings text-base font-semibold text-ink">RezPoint</p>
          <p className="mt-1">
            © {new Date().getFullYear()} {OPERATOR} · {LOCATION}
          </p>
          <p className="mt-1">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-body underline hover:text-ink">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-body no-underline hover:text-ink hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
