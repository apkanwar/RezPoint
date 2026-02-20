export default function SocialProof({ avatars = [], ratingLabel, supportingText }) {
  return (
    <div className="mt-8 flex items-center gap-3.5 [animation:fadeUp_0.6s_cubic-bezier(.22,1,.36,1)_0.92s_both] opacity-0">
      <div className="flex">
        {avatars.map((avatar, i) => (
          <div
            key={avatar.id ?? avatar.letter ?? i}
            className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${avatar.gradient} font-main text-xs font-bold text-white ${
              i > 0 ? "-ml-2" : ""
            }`}
          >
            {avatar.letter}
          </div>
        ))}
      </div>
      <div>
        {ratingLabel && <div className="text-[13px] text-[#f59e0b]">{ratingLabel}</div>}
        {supportingText && (
          <div className="font-dText text-[13px] font-medium text-[#7a8aab]">
            {supportingText}
          </div>
        )}
      </div>
    </div>
  );
}
