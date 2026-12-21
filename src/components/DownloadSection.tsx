import { Smartphone, Download } from 'lucide-react';
import { SITE_INFO } from '../data/dhammapuzarData';

export function DownloadSection() {
  return (
    <section id="down" className="py-20 bg-[#FAF9F6] border-t border-stone-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
        <div className="space-y-3">
          <span className="text-emerald-700 font-semibold text-xs sm:text-sm tracking-wider uppercase inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80">
            မိုဘိုင်းအက်ပလီကေးရှင်း
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-sans tracking-tight">
            {SITE_INFO.downloadAppText}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            အင်တာနက် မလိုဘဲ အချိန်မရွေး နေရာမရွေး ရွတ်ဖတ်ပူဇော်နိုင်ရန် ဖုန်းထဲတွင် ထည့်သွင်းထားနိုင်ပါသည်
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            href={SITE_INFO.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white hover:bg-stone-50 text-slate-900 border border-stone-200 hover:border-amber-400 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
          >
            <Smartphone className="w-7 h-7 text-amber-600" />
            <div className="text-left">
              <div className="text-[11px] text-slate-500 uppercase tracking-wider font-medium">GET IT ON</div>
              <div className="text-base font-bold text-slate-900">Google Play Store</div>
            </div>
          </a>

          <a
            href={SITE_INFO.apkUrl}
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-600/20 transition-all duration-300 hover:-translate-y-0.5 font-semibold"
          >
            <Download className="w-7 h-7 text-white" />
            <div className="text-left">
              <div className="text-[11px] text-amber-100 font-semibold uppercase tracking-wider">DIRECT DOWNLOAD</div>
              <div className="text-base font-bold text-white">Download APK (v1.0.4)</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
