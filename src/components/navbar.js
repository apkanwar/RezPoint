import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Menu, X } from "lucide-react";

export default function NavbarPrimary({ navItems }) {
  const { brand, links = [], cta = [] } = navItems ?? {};
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const router = useRouter();

  // Close the menu on navigation, on Escape (returning focus to the button) and when the window widens.
  useEffect(() => setOpen(false), [router.asPath]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isCurrent = (href) => router.pathname === href || router.pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-[200] border-b border-rule bg-paper">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-page items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded-s no-underline">
          <Image src={brand.logo} width={24} height={24} alt="" />
          <span className="font-headings text-xl font-semibold tracking-tight text-ink">
            {brand.name}
            <span style={{ color: brand.accent }}>{brand.accentText}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className="rounded-s px-3 py-2 text-[15px] font-medium text-body no-underline hover:bg-white hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {link.label}
            </Link>
          ))}
          {cta.map((button) => (
            <Link
              key={button.href}
              href={button.href}
              className="ml-2 inline-flex min-h-[40px] items-center rounded-m bg-action px-4 text-[15px] font-semibold text-white no-underline hover:bg-action-hover"
            >
              {button.label}
            </Link>
          ))}
        </div>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-m border border-rule bg-white text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} strokeWidth={2} aria-hidden /> : <Menu size={22} strokeWidth={2} aria-hidden />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-rule bg-paper px-5 pb-5 pt-2 md:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href} className="border-b border-rule">
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="block py-3.5 text-base font-semibold text-ink no-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {cta.map((button) => (
            <Link
              key={button.href}
              href={button.href}
              className="mt-4 flex min-h-[48px] items-center justify-center rounded-m bg-action text-base font-semibold text-white no-underline hover:bg-action-hover"
            >
              {button.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
