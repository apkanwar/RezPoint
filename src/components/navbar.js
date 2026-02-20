import Link from "next/link";
import UIComponentsDropdown from "./UIComponentsDropdown";

export default function NavbarPrimary({ brand, menuLinks = [], dropdownItems = [], cta, navItems, onNavigate }) {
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

  return (
    <nav className="fixed inset-x-0 top-0 z-[200] flex h-[66px] items-center justify-between border-b border-black/[0.07] bg-[#f5f8ff]/80 px-10 shadow-[0_1px_24px_rgba(0,20,80,0.06)] backdrop-blur-xl [animation:slideDown_0.55s_cubic-bezier(.22,1,.36,1)_both]">
      <Link
        href={resolvedBrand?.href ?? "/"}
        onClick={onNavigate}
        className="group flex items-center gap-2.5 no-underline"
      >
        <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-gradient-to-br from-[#0099FF] to-[#00c1ff] shadow-[0_4px_14px_rgba(0,153,255,0.35)] transition-shadow group-hover:shadow-[0_6px_22px_rgba(0,193,255,0.55)]">
          {resolvedBrand?.logoSvg ? (
            resolvedBrand.logoSvg
          ) : (
            <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          )}
        </div>
        <span className="font-main text-[1.35rem] font-extrabold tracking-[-0.03em] text-[#0d1526]">
          {resolvedBrand?.name ?? "Rez"}
          <span className="text-eazy-main-100" style={{ color: brandAccent }}>
            {resolvedBrand?.accentText ?? "Point"}
          </span>
        </span>
      </Link>

      <div className="flex items-center gap-0.5">
        {resolvedLinks.map((link) => (
          <Link
            key={link.id ?? link.href}
            href={link.href}
            onClick={onNavigate}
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
              onClick={onNavigate}
              className="ml-2.5 rounded-[10px] bg-eazy-main-100 px-5 py-2 font-main text-sm font-bold text-white shadow-[0_4px_18px_rgba(0,153,255,0.38)] transition-all hover:-translate-y-px hover:bg-[#00c1ff] hover:shadow-[0_6px_26px_rgba(0,193,255,0.5)]"
              style={{ backgroundColor: bg }}
            >
              {button.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
