import { useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

export function DigitalBeadCounter() {
  const [beadCount, setBeadCount] = useState<number>(0);
  const [roundsCount, setRoundsCount] = useState<number>(0);
  const targetBeads = 108;

  const handleIncrement = () => {
    if (beadCount + 1 >= targetBeads) {
      setBeadCount(0);
      setRoundsCount((prev) => prev + 1);
    } else {
      setBeadCount((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setBeadCount(0);
    setRoundsCount(0);
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F3] border border-amber-200/80 text-slate-900 shadow-xs space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-700 block">
            ဒစ်ဂျစ်တယ် ပုတီးစိပ်ကိရိယာ
          </span>
          <h4 className="text-xl sm:text-2xl font-bold text-slate-900 font-sans">ပုတီး ၁၀၈ လုံး စိပ်တွက်ရန်</h4>
        </div>
        <div className="text-right">
          <span className="text-xs sm:text-sm text-slate-500 block font-medium">အပတ်ရေ</span>
          <span className="text-2xl sm:text-3xl font-extrabold text-amber-700">{roundsCount} ပတ်</span>
        </div>
      </div>

      {/* Progress and Counter */}
      <div className="flex flex-col items-center justify-center py-4 space-y-4">
        <div className="relative flex items-center justify-center">
          <div className="w-44 h-44 rounded-full border-4 border-amber-300 flex flex-col items-center justify-center bg-white shadow-sm">
            <span className="text-6xl font-extrabold text-amber-700 font-mono">
              {beadCount}
            </span>
            <span className="text-sm text-slate-500 mt-1 font-medium">/ {targetBeads} လုံး</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-md bg-stone-200 h-3 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-500 to-amber-600 h-full transition-all duration-200"
            style={{ width: `${(beadCount / targetBeads) * 100}%` }}
          />
        </div>

        {/* Counter controls */}
        <div className="flex items-center gap-4 pt-3">
          <button
            onClick={handleIncrement}
            className="px-8 py-4 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg sm:text-xl shadow-md shadow-amber-600/20 active:scale-95 transition-all flex items-center gap-2.5"
          >
            <Sparkles className="w-6 h-6" />
            <span>ပုတီး ၁ လုံး ချရန်</span>
          </button>
          <button
            onClick={handleReset}
            title="ပြန်စရန်"
            className="p-4 rounded-2xl bg-white hover:bg-stone-100 text-slate-600 hover:text-slate-900 border border-stone-200 transition-colors"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
