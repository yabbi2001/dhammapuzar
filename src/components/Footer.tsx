import { ExternalLink, MapPin, Mail } from 'lucide-react';
import { SITE_INFO } from '../data/dhammapuzarData';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
}

export function Footer({ onNavigateToSection }: FooterProps) {
  return (
    <footer id="contact" className="bg-white text-slate-600 pt-16 pb-12 border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Company Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/dhammapuzar/dhamma.png" alt="Htut Logo" className="w-9 h-9 object-contain" />
              <h4 className="font-bold text-lg text-slate-900 font-sans">{SITE_INFO.companyName}</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {SITE_INFO.companyDesc}
            </p>
          </div>

          {/* Column 2: Products */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider">
              Related Products
            </h4>
            <ul className="space-y-2 text-xs">
              {SITE_INFO.relatedProducts.map((prod, idx) => (
                <li key={idx}>
                  <a
                    href={prod.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-amber-700 transition-colors flex items-center justify-between"
                  >
                    <span>{prod.name}</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Scripture Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider">
              အမြန်ဖတ်ရှုရန်
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigateToSection('kantop')} className="hover:text-amber-700 transition-colors">
                  ဘုရားကန်တော့ခန်း
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('paite')} className="hover:text-amber-700 transition-colors">
                  ပရိတ်ကြီး (၁၁) သုတ်
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('twentyfour')} className="hover:text-amber-700 transition-colors">
                  ၂၄ ပစ္စည်းမဟာ ပဋ္ဌာန်းပါဠိတော်
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('dahamaset')} className="hover:text-amber-700 transition-colors">
                  ဓမ္မစကြာပါဠိတော်
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateToSection('gonetaw')} className="hover:text-amber-700 transition-colors">
                  ဂုဏ်တော်ကွန်ချာ
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider">
              ဆက်သွယ်ရန်
            </h4>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-600" />
                <span>{SITE_INFO.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <span>Facebook စာမျက်နှာ</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="pt-8 border-t border-stone-200 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HTUT Media Co., Ltd. All rights reserved.</p>
          <p className="mt-1 text-slate-400">ပါဠိ - မြန်မာ နှစ်ဘာသာဖြင့် ရွတ်ဖတ်ပူဇော်နိုင်မည့် ထွဋ် ဓမ္မပူဇာ</p>
        </div>
      </div>
    </footer>
  );
}
