'use client';

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function UIComponentsDropdown({ items = [], label = "UI Components" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 rounded-lg border-none bg-transparent px-[14px] py-[6px] font-dText text-[13.5px] font-medium transition-all cursor-pointer ${open ? "bg-[#e0f4ff] text-eazy-main-100" : "text-[#3a4a6b] hover:bg-[#e0f4ff] hover:text-eazy-main-100"
          }`}
      >
        {label}
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180 text-eazy-main-100" : "text-[#7a8aab]"}`}
        />
      </button>

      <div
        className={`absolute right-0 top-[calc(100%+8px)] w-[248px] origin-top-right rounded-2xl border border-[rgba(0,100,200,0.1)] bg-white p-2 shadow-[0_20px_60px_rgba(0,20,80,0.13),0_0_0_1px_rgba(0,153,255,0.04)] transition-all duration-200 ${open
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0"
          }`}
      >
        {items.map((item, i) => (
          <div key={item.href ?? item.id}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 rounded-[10px] px-3 py-2.5 no-underline transition-all hover:bg-[#e0f4ff]"
            >
              <div className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(0,153,255,0.08)] text-eazy-main-100 transition-all group-hover:bg-eazy-main-100 group-hover:text-white">
                {item.icon}
              </div>
              <div>
                <span className="block font-dText text-[13px] font-semibold text-[#0d1526] group-hover:text-eazy-main-100">
                  {item.label}
                </span>
                <span className="block font-dText text-[11px] text-[#7a8aab] group-hover:text-[rgba(0,153,255,0.7)]">
                  {item.desc}
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
