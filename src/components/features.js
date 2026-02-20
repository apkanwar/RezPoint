export default function FeatureStatGrid({ features = [], stats = [], accentColor = "#0099FF" }) {
  return (
    <div className="flex flex-col gap-3 [animation:fadeUp_0.7s_cubic-bezier(.22,1,.36,1)_0.9s_both] opacity-0">
      {features.map((f) => (
        <div
          key={f.id ?? f.title}
          className="group flex cursor-default items-start gap-4 rounded-[18px] border border-black/[0.07] bg-white p-5 shadow-[0_2px_12px_rgba(0,20,80,0.07)] transition-all duration-300 hover:translate-x-1 hover:border-[rgba(0,153,255,0.15)] hover:shadow-[0_8px_32px_rgba(0,20,80,0.10),0_0_0_2px_rgba(0,153,255,0.1)]"
        >
          <div
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-xl"
            style={{ backgroundColor: f.bgColor ?? "#eff6ff" }}
          >
            {f.emoji}
          </div>
          <div className="flex-1">
            <div className="font-main text-[15px] font-bold tracking-[-0.01em] text-[#0d1526]">
              {f.title}
            </div>
            <div className="mt-0.5 font-dText text-xs leading-6 text-[#7a8aab]">
              {f.desc}
            </div>
          </div>
          {f.tag && (
            <span
              className="mt-0.5 flex-shrink-0 self-start rounded-full px-2.5 py-0.5 font-main text-xs font-semibold"
              style={{ backgroundColor: "#e0f4ff", color: accentColor }}
            >
              {f.tag}
            </span>
          )}
        </div>
      ))}

      {stats.length > 0 && (
        <div className="mt-1 grid grid-cols-3 gap-2.5">
          {stats.map((s) => (
            <div
              key={s.id ?? s.label}
              className="rounded-[14px] border border-black/[0.07] bg-white p-4 text-center shadow-[0_2px_12px_rgba(0,20,80,0.07)] transition-all hover:-translate-y-0.5 hover:border-[rgba(0,153,255,0.2)] hover:shadow-[0_8px_32px_rgba(0,20,80,0.10)]"
            >
              <span className="block font-main text-[1.7rem] font-extrabold leading-none text-eazy-main-100" style={{ color: accentColor }}>
                {s.value}
              </span>
              <span className="mt-1 block font-dText text-[11px] font-medium text-[#7a8aab]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
