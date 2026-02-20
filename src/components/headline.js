import Link from "next/link";

function highlight(text, accentWord, cursiveWord) {
  const tokens = [accentWord, cursiveWord].filter(Boolean);
  if (tokens.length === 0) return [text];

  const pattern = `(${tokens.map((t) => escapeRegExp(t)).join("|")})`;
  const parts = text.split(new RegExp(pattern, "g")).filter(Boolean);
  return parts.map((part, idx) => {
    if (accentWord && part === accentWord) {
      return (
        <span key={idx} className="text-eazy-main-100">
          {part}
        </span>
      );
    }
    if (cursiveWord && part === cursiveWord) {
      return (
        <span key={idx} className="font-cursive text-[0.88em] font-normal text-[#7c5cbf]">
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");
}

export default function Headline({
  lines = [],
  accentWord,
  cursiveWord,
  subheading,
  primaryCta,
  secondaryCta,
}) {
  return (
    <div className="flex flex-col items-start">
      {lines.map((line, idx) => {
        const delay = 0.42 + idx * 0.1;
        return (
          <h1
            key={idx}
            className={`block font-headings text-[clamp(40px,4.8vw,72px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#0d1526] [animation:fadeUp_0.6s_cubic-bezier(.22,1,.36,1)_${delay.toFixed(
              2
            )}s_both]`}
          >
            {highlight(line, accentWord, cursiveWord)}
          </h1>
        );
      })}

      {subheading && (
        <p className="mt-6 max-w-[440px] font-dText text-[15px] leading-[1.72] text-[#3a4a6b] [animation:fadeUp_0.6s_cubic-bezier(.22,1,.36,1)_0.72s_both]">
          {subheading}
        </p>
      )}

      {(primaryCta || secondaryCta) && (
        <div className="mt-9 flex items-center gap-3 [animation:fadeUp_0.6s_cubic-bezier(.22,1,.36,1)_0.82s_both]">
          {primaryCta && (
            <Link
              href={primaryCta.href}
              className="group flex items-center gap-2 rounded-xl bg-eazy-main-100 px-7 py-3.5 font-headings text-base font-bold text-white no-underline shadow-[0_6px_22px_rgba(0,153,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#00c1ff] hover:shadow-[0_10px_32px_rgba(0,193,255,0.5)]"
            >
              {primaryCta.label}
              {primaryCta.icon && <span className="transition-transform group-hover:translate-x-1">{primaryCta.icon}</span>}
            </Link>
          )}
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="rounded-xl border-[1.5px] border-black/10 bg-white px-6 py-3.5 font-headings text-base font-semibold text-[#3a4a6b] no-underline shadow-[0_2px_12px_rgba(0,20,80,0.07)] transition-all hover:-translate-y-px hover:border-[rgba(0,153,255,0.2)] hover:text-eazy-main-100 hover:shadow-[0_8px_32px_rgba(0,20,80,0.10)]"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
