import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      title="ထိပ်ဆုံးသို့ ပြန်တက်ရန်"
      className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-amber-600 text-white shadow-lg shadow-amber-600/25 hover:bg-amber-700 transition-all hover:scale-110 active:scale-95 border border-amber-500"
    >
      <ChevronUp className="w-6 h-6" />
    </button>
  );
}
