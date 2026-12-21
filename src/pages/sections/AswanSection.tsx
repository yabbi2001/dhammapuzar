import { DigitalBeadCounter } from '../../components/DigitalBeadCounter';
import { DHAMMA_TOPICS } from '../../data/dhammapuzarData';

export function AswanSection() {
  const topic = DHAMMA_TOPICS.find((t) => t.id === 'aswan');

  return (
    <section id="aswan" className="scroll-mt-28 space-y-6">
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/80 p-1.5 flex items-center justify-center">
            <img src="/dhammapuzar/ootaw.png" alt="Bead Counting" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans">
              ၉။ အစွမ်းထက် ပုတီးစိပ်နည်းအမျိုးမျိုး
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Rosary & Bead Recitation Methods</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200/80 space-y-8">
        {/* Interactive Digital Mala Counter */}
        <DigitalBeadCounter />

        {/* Methods list */}
        <div className="space-y-4">
          {topic?.verses.map((v, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 space-y-2">
              <h4 className="font-bold text-amber-800 text-lg sm:text-xl font-sans">{v.heading}</h4>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">{v.myanmar}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
