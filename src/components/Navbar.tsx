import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onScrollToTop: () => void;
}

export function Navbar({ onNavigate, onScrollToTop }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setShowMobileMenu(false);
    onNavigate(sectionId);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-2.5 border-b border-stone-200/80'
          : 'bg-white/85 backdrop-blur-md py-3.5 border-b border-stone-200/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        {/* Clean Lotus Emblem + Brand Title */}
        <button
          onClick={onScrollToTop}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="w-6 h-6 text-amber-600"
              aria-hidden="true"
            >
              <path
                d="M18 6C15.5 10.5 14 14.5 14 19C14 22.5 15.8 25.5 18 27C20.2 25.5 22 22.5 22 19C22 14.5 20.5 10.5 18 6Z"
                stroke="currentColor"
                strokeWidth="1.8"
                fill="rgba(217,119,6,0.14)"
              />
              <path
                d="M18 27C13 26.2 9.5 23 8 18C11.5 18.2 14.5 20 16.2 22.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M18 27C23 26.2 26.5 23 28 18C24.5 18.2 21.5 20 19.8 22.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M10 28.5H26"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 font-sans">
              ထွဋ် <span className="text-amber-700">ဓမ္မပူဇာ</span>
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-4 sm:gap-6 text-sm sm:text-base font-medium">
          <button
            onClick={() => handleNavClick('about')}
            className="text-slate-700 hover:text-amber-700 transition-colors font-sans"
          >
            အကြောင်းအရာ
          </button>

          <span className="text-amber-400 text-[10px] select-none">●</span>

          <button
            onClick={() => handleNavClick('services')}
            className="text-slate-700 hover:text-amber-700 transition-colors font-sans"
          >
            မာတိကာ
          </button>

          <span className="text-amber-400 text-[10px] select-none">●</span>

          <button
            onClick={() => handleNavClick('down')}
            className="text-slate-700 hover:text-amber-700 transition-colors font-sans"
          >
            ဒေါင်းလုတ်
          </button>

          <span className="text-amber-400 text-[10px] select-none">●</span>

          <button
            onClick={() => handleNavClick('contact')}
            className="text-slate-700 hover:text-amber-700 transition-colors font-sans"
          >
            ဆက်သွယ်ရန်
          </button>

          <button
            onClick={() => handleNavClick('services')}
            className="ml-2 px-4 py-1.5 rounded-full text-sm font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300/80 transition-colors font-sans"
          >
            ဖတ်ရှုရန်
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-2 rounded-xl bg-stone-100 border border-stone-200 text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition-colors"
            aria-label="Toggle Navigation"
          >
            {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {showMobileMenu && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-stone-200 px-5 pt-3 pb-5 space-y-2 mt-2 shadow-lg">
          <button
            onClick={() => handleNavClick('about')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-base text-slate-700 hover:bg-amber-50 hover:text-amber-800 font-sans transition-colors"
          >
            အကြောင်းအရာ
          </button>
          <button
            onClick={() => handleNavClick('services')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-base text-slate-700 hover:bg-amber-50 hover:text-amber-800 font-sans transition-colors"
          >
            မာတိကာ
          </button>
          <button
            onClick={() => handleNavClick('down')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-base text-slate-700 hover:bg-amber-50 hover:text-amber-800 font-sans transition-colors"
          >
            ဒေါင်းလုတ်
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-base text-slate-700 hover:bg-amber-50 hover:text-amber-800 font-sans transition-colors"
          >
            ဆက်သွယ်ရန်
          </button>
        </div>
      )}
    </nav>
  );
}
