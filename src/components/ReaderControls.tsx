interface ReaderControlsProps {
  fontSizeLevel: number;
  setFontSizeLevel: (level: number) => void;
}

export function ReaderControls({ fontSizeLevel, setFontSizeLevel }: ReaderControlsProps) {
  return (
    <div className="sticky top-[62px] z-30 bg-white/95 backdrop-blur-md text-slate-700 py-3 px-4 shadow-xs border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2.5">
          <span className="text-slate-700 font-semibold text-sm">စာလုံးအရွယ်အစား:</span>
          <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200">
            {[1, 2, 3, 4].map((level) => (
              <button
                key={level}
                onClick={() => setFontSizeLevel(level)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  fontSizeLevel === level
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {level}x
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <span className="bg-emerald-50 text-emerald-700 font-medium px-3 py-1 rounded-full border border-emerald-200/80">
            ကဏ္ဍ ၁၀ ခု ပါဝင်သည်
          </span>
        </div>
      </div>
    </div>
  );
}
