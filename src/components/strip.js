import Marquee from "react-fast-marquee";

export default function TechStrip({ techList = [], separatorColor = "rgba(0,0,0,0.07)" }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.07] bg-[#f5f8ff]/90 backdrop-blur-md [animation:fadeIn_0.8s_ease_1.2s_both] opacity-0">
      <div className="hidden h-[42px] items-center justify-center px-8 md:flex">
        {techList.map((t, i) => (
          <div key={t} className="flex items-center">
            <div className="flex items-center gap-1.5 px-4 font-dText text-sm font-semibold text-plum transition-colors hover:text-eazy-main-100 cursor-default">
              {t}
            </div>
            {i < techList.length - 1 && <div className="h-[5px] w-[5px] rounded-full bg-eazy-main-100 opacity-50" />}
          </div>
        ))}
      </div>

      <div className="flex h-[42px] items-center md:hidden">
        <Marquee gradient={false} speed={40} pauseOnHover className="w-full">
          {techList.map((t, i) => (
            <div key={t} className="flex items-center">
              <div className="flex items-center gap-1.5 px-4 font-dText text-sm font-semibold text-plum">
                {t}
              </div>
              {i < techList.length - 1 && <div className="mr-2 h-[5px] w-[5px] rounded-full bg-eazy-main-100 opacity-60" />}
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
