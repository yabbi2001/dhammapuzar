interface SectionProps {
  fontSizeClass: string;
}

export function DaranaSection({ fontSizeClass }: SectionProps) {
  return (
    <section id="darana" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/darana.png" alt="Dharana" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၆။ ဓရဏ ပရိတ်တော်
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Dharana Paritta</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">ဓာရဏသုတ်တော် ဖြစ်ပေါ်လာပုံနှင့် အစွမ်းသတ္တိ</h3>
          <p className={`text-slate-800 ${fontSizeClass} indent-8 leading-loose font-medium`}>
            ဂေါတမ မြတ်စွာဘုရားသည် ညီတော် အာနန္ဒာအား ဓာရဏသုတ်တော်ကို ဟော၍ လူဒါယကာ-ဒါယိကာမတို့အား တစ်ဆင့် ဟောကြားရန်၊ ရှင်းလင်း သင်ပြရန် အမိန့်ရှိသော သုတ်တော် ဖြစ်ပါသည်။
          </p>
          <p className={`text-slate-700 ${fontSizeClass} indent-8 leading-loose`}>
            ဓာရဏ ပရိတ်တော်တွင် ဝိပဿီ၊ သိခီ၊ ဝေဿဘူ၊ ကကုသန်၊ ကောဏာဂုံ၊ ကဿပ၊ ဂေါတမ တည်းဟူသော ဘုရားခုနစ်ဆူအား ရှိခိုးပါ၍ ကျရောက်လတ္တံ့သော ဘေးခပ်သိမ်း ရန်ခပ်သိမ်း ကင်းငြိမ်းအောင် ဗုဒ္ဓ၊ ဓမ္မ၊ သံဃာဂုဏ်တော် ကျေးဇူးတော်တို့ကို ဖွဲ့ဆိုထားသည်မှစ၍ ဓာရဏသုတ်တော် ဖြစ်ပေါ်ရွတ်ဆို ပွားများခဲ့ကြပါသတည်း။
          </p>
        </div>

        <div className="pt-6 border-t border-stone-200/70 space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-amber-800 font-sans">ဓာရဏသုတ်တော် အစပိုင်းပါဠိတော်</h3>
          <div className="p-6 rounded-2xl bg-[#FAF8F3] border border-amber-200/70 font-bold text-slate-900 leading-loose text-base sm:text-xl">
            ဗုဒ္ဓါနံ ဇီဝိတဿ န သက္ကာ ကေနစိ အန္တရာယော ကာတုံ၊ တထာ မေ ဟောတု။ အတီတံသေ ဗုဒ္ဓဿ ဘဂဝတော အပ္ပဋိဟတံ ဉာဏံ၊ အနာဂတံသေ ဗုဒ္ဓဿ ဘဂဝတော အပ္ပဋိဟတံ ဉာဏံ၊ ပစ္စုပ္ပန္နံသေ ဗုဒ္ဓဿ ဘဂဝတော အပ္ပဋိဟတံ ဉာဏံ။ ဣမေဟိ တီဟိ ဓမ္မေဟိ သမန္နာဂတဿ ဗုဒ္ဓဿ ဘဂဝတော သဗ္ဗံ ကာယကမ္မံ ဉာဏပုဗ္ဗင်္ဂမံ ဉာဏာနုပရိဝတ္တံ၊ သဗ္ဗံ ဝစီကမ္မံ ဉာဏပုဗ္ဗင်္ဂမံ ဉာဏာနုပရိဝတ္တံ၊ သဗ္ဗံ မနောကမ္မံ ဉာဏပုဗ္ဗင်္ဂမံ ဉာဏာနုပရိဝတ္တံ။
          </div>
        </div>
      </div>
    </section>
  );
}
