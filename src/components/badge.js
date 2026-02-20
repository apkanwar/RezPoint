export default function StatusBadge({ status, location, accentColor = "#16c76e", available = true }) {
  return (
    <div className="mb-8 flex items-center gap-2 rounded-full border border-[rgba(0,153,255,0.2)] bg-white px-3.5 py-1.5 shadow-[0_2px_12px_rgba(0,20,80,0.07)]">
      {available && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full" style={{ backgroundColor: accentColor, opacity: 0.6 }} />
          <span className="relative h-2 w-2 rounded-full" style={{ backgroundColor: accentColor }} />
        </span>
      )}
      <span className="font-dText text-xs font-semibold text-[#3a4a6b]">
        <strong className="font-bold text-[#0d1526]">{status}</strong>
        {location ? ` · ${location}` : ""}
      </span>
    </div>
  );
}
