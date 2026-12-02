import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import UIComponentsDropdown from "./UIComponentsDropdown";
import Image from "next/image";

export default function NavbarPrimary({ brand, menuLinks = [], dropdownItems = [], cta, navItems, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef(null);
  const navArray = Array.isArray(navItems) ? navItems : [];
  const brandItem = navArray.find((i) => i.type === "brand");
  const linksItem = navArray.find((i) => i.type === "links");
  const submenuItem = navArray.find((i) => i.type === "submenu");
  const ctaItem = navArray.find((i) => i.type === "cta");

  const navObj = !Array.isArray(navItems) && typeof navItems === "object" ? navItems : {};

  const resolvedBrand = brandItem?.brand ?? navObj.brand ?? brand;
  const resolvedLinks = linksItem?.items ?? navObj.links ?? menuLinks ?? [];

  const resolvedSubmenus = (() => {
    if (submenuItem?.items) {
      return [{ label: submenuItem.label, items: submenuItem.items }];
    }
    const sm = navObj.submenu;
    if (Array.isArray(sm)) {
      if (sm.some((s) => s && s.items)) {
        return sm.map((s, idx) => ({
          label: s?.label ?? `Menu ${idx + 1}`,
          items: s?.items ?? [],
        }));
      }
      // array of item arrays or items
      const flatItems = sm.flat();
      if (flatItems.length) return [{ label: "Menu", items: flatItems }];
    }
    if (Array.isArray(dropdownItems) && dropdownItems.length) {
      return [{ label: "Menu", items: dropdownItems }];
    }
    return [];
  })();

  const rawCta = ctaItem?.cta ?? navObj.cta ?? cta;
  const ctas = Array.isArray(rawCta) ? rawCta : rawCta ? [rawCta] : [];

  const brandAccent = resolvedBrand?.accent ?? "#0099FF";

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href, event) => {
    setMobileOpen(false);
    onNavigate?.(event);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-[200] flex h-20 items-center justify-between border-b border-black/[0.07] bg-[#f5f8ff]/85 px-5 sm:px-8 md:px-12 lg:px-20 xl:px-32 shadow-[0_1px_24px_rgba(0,20,80,0.06)] backdrop-blur-xl [animation:slideDown_0.55s_cubic-bezier(.22,1,.36,1)_both]">
      <div className="relative flex w-full items-center justify-between gap-3">
        <Link
          href={resolvedBrand?.href ?? "/"}
          onClick={(e) => handleNavClick(resolvedBrand?.href ?? "/", e)}
          className="group flex items-center gap-2.5 no-underline"
        >
          {resolvedBrand?.logo ? (
            <Image src={resolvedBrand.logo} width={24} height={24} alt="Brand logo" />
          ) : (
            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-gradient-to-br from-[#0099FF] to-[#00c1ff] shadow-[0_4px_14px_rgba(0,153,255,0.35)] transition-shadow group-hover:shadow-[0_6px_22px_rgba(0,193,255,0.55)]">
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
          )}
          <span className="font-dText tracking-wide text-2xl font-extrabold text-custom-black">
            {resolvedBrand?.name}
            <span className="text-eazy-main-100" style={{ color: brandAccent }}>
              {resolvedBrand?.accentText}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {resolvedLinks.map((link) => (
            <Link
              key={link.id ?? link.href}
              href={link.href}
              onClick={(e) => handleNavClick(link.href, e)}
              className="rounded-lg px-[14px] py-[6px] font-dText text-[13.5px] font-medium text-[#3a4a6b] transition-all hover:bg-[#e0f4ff] hover:text-eazy-main-100"
            >
              {link.label}
            </Link>
          ))}

          {resolvedSubmenus.map((menu, idx) => (
            <UIComponentsDropdown key={menu.label ?? idx} items={menu.items} label={menu.label ?? `Menu ${idx + 1}`} />
          ))}

          {ctas.map((button, idx) => {
            const bg = button.background ?? brandAccent;
            return (
              <Link
                key={button.href ?? idx}
                href={button.href}
                onClick={(e) => handleNavClick(button.href, e)}
                className="ml-2.5 rounded-[10px] bg-eazy-main-100 px-5 py-2 font-headings text-sm font-bold text-white shadow-[0_4px_18px_rgba(0,153,255,0.38)] transition-all hover:-translate-y-px hover:bg-[#00c1ff] hover:shadow-[0_6px_26px_rgba(0,193,255,0.5)]"
                style={{ backgroundColor: bg }}
              >
                {button.label}
              </Link>
            );
          })}
        </div>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-black/5 bg-white/90 text-[#0d1526] shadow-[0_6px_18px_rgba(0,15,60,0.08)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(0,20,80,0.12)] focus:outline-none focus:ring-2 focus:ring-[#0099FF]/50 md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
        </button>

        <div
          className={`absolute left-0 right-0 top-[calc(100%+12px)] md:hidden transition-all duration-200 ${mobileOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
        >
          <div className="mx-[-5px] sm:mx-[-8px] md:mx-0 px-5 sm:px-8">
            <div className="rounded-2xl border border-black/[0.07] bg-white shadow-[0_22px_70px_rgba(0,20,80,0.18)] backdrop-blur-xl">
              <div className="flex flex-col gap-1 p-3">
                {resolvedLinks.map((link) => (
                  <Link
                    key={link.id ?? link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(link.href, e)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 font-dText text-[15px] font-semibold text-[#0d1526] transition-colors hover:bg-[#e0f4ff] hover:text-eazy-main-100"
                  >
                    {link.label}
                    <span className="text-[13px] text-[#7a8aab]">→</span>
                  </Link>
                ))}
              </div>

              {resolvedSubmenus.map((menu, idx) => (
                <div key={menu.label ?? idx} className="border-t border-black/[0.05] px-3 py-3">
                  <div className="px-2 pb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7a8aab]">{menu.label ?? `Menu ${idx + 1}`}</div>
                  <div className="grid grid-cols-1 gap-2">
                    {menu.items.map((item) => (
                      <Link
                        key={item.href ?? item.id}
                        href={item.href}
                        onClick={(e) => handleNavClick(item.href, e)}
                        className="flex items-center justify-between rounded-xl px-4 py-3 text-[14px] font-semibold text-[#0d1526] transition-colors hover:bg-[#e0f4ff] hover:text-eazy-main-100"
                      >
                        <span className="flex items-center gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[rgba(0,153,255,0.08)] text-eazy-main-100">
                            {item.icon}
                          </span>
                          <span className="flex flex-col leading-tight">
                            <span className="font-dText">{item.label}</span>
                            {item.desc && <span className="text-[12px] font-normal text-[#7a8aab]">{item.desc}</span>}
                          </span>
                        </span>
                        <span className="text-[13px] text-[#7a8aab]">→</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {ctas.length > 0 && (
                <div className="border-t border-black/[0.05] px-3 pb-4 pt-3">
                  <div className="flex flex-col gap-2">
                    {ctas.map((button, idx) => {
                      const bg = button.background ?? brandAccent;
                      return (
                        <Link
                          key={button.href ?? idx}
                          href={button.href}
                          onClick={(e) => handleNavClick(button.href, e)}
                          className="flex items-center justify-center rounded-xl px-5 py-3 text-[15px] font-headings font-bold text-white shadow-[0_8px_26px_rgba(0,153,255,0.32)] transition-transform hover:-translate-y-[1px]"
                          style={{ backgroundColor: bg }}
                        >
                          {button.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="fixed inset-0 top-20 z-[150] bg-[#0d1526]/30 backdrop-blur-[1px] md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </nav>
  );
}
