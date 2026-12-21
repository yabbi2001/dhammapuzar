import { useState } from 'react';
import { Search, X, ChevronRight, Copy, Check } from 'lucide-react';
import { DHAMMA_TOPICS } from '../data/dhammapuzarData';

interface TopicsSectionProps {
  onNavigateToSection: (sectionId: string) => void;
  onCopyText: (text: string, id: string) => void;
  copiedId: string | null;
}

export function TopicsSection({ onNavigateToSection, onCopyText, copiedId }: TopicsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('အားလုံး');

  const allTags = [
    'အားလုံး',
    'ဝတ်ပြုဆုတောင်း',
    'ပရိတ်တော်',
    'ပဋ္ဌာန်းဒေသနာ',
    'ဂုဏ်တော်ကိုးပါး',
    'ပုတီးစိပ်နည်း',
    'မေတ္တာနှင့်အမျှ',
  ];

  const filteredTopics = DHAMMA_TOPICS.filter((topic) => {
    const matchesTag =
      selectedTag === 'အားလုံး' ||
      topic.badge === selectedTag ||
      topic.tags.includes(selectedTag);

    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesTag;

    const matchesQuery =
      topic.titleMm.toLowerCase().includes(query) ||
      topic.titleEn.toLowerCase().includes(query) ||
      topic.summary.toLowerCase().includes(query) ||
      topic.intro.toLowerCase().includes(query) ||
      topic.tags.some((t) => t.toLowerCase().includes(query)) ||
      topic.verses.some(
        (v) =>
          (v.heading && v.heading.toLowerCase().includes(query)) ||
          (v.myanmar && v.myanmar.toLowerCase().includes(query)) ||
          (v.pali && v.pali.toLowerCase().includes(query))
      );

    return matchesTag && matchesQuery;
  });

  return (
    <section id="services" className="py-20 border-b border-stone-200/70 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-amber-800 font-semibold text-sm sm:text-base tracking-wider uppercase inline-block px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200/80">
            မာတိကာ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 font-sans tracking-tight leading-snug">
            နေ့စဉ် ဝတ်ပြုပူဇော်ဖွယ် ဘုရားရှိခိုးနှင့် သုတ်တော်များ
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            မိမိ ဖတ်ရှုလိုသော သုတ်တော်၊ ဂါထာ၊ ပရိတ်တော်များကို ရွေးချယ်ဖတ်ရှုနိုင်ပါသည်
          </p>
        </div>

        {/* Search and Tag Filters matching preview */}
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="သုတ်တော်၊ ဂါထာ သို့မဟုတ် ပါဠိတော်များ ရှာဖွေပါ (ဥပမာ - ဩကာသ၊ ပရိတ်၊ ၂၄ ပစ္စည်း၊ ဓမ္မစကြာ)..."
              className="w-full pl-13 pr-11 py-4 rounded-full bg-white border border-stone-200 text-slate-800 placeholder-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 text-base sm:text-lg transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4.5 py-2 rounded-full text-sm sm:text-base font-medium transition-all ${
                  selectedTag === tag
                    ? 'bg-amber-600 text-white font-semibold shadow-sm shadow-amber-600/20'
                    : 'bg-white text-slate-600 hover:bg-amber-50 hover:text-amber-800 border border-stone-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white rounded-2xl p-6 sm:p-7 shadow-xs border border-stone-200/80 hover:border-amber-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    {topic.badge}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/70 p-2 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <img
                      src={topic.icon}
                      alt={topic.titleMm}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/dhammapuzar/dhamma.png';
                      }}
                    />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-1.5 group-hover:text-amber-700 transition-colors font-sans leading-snug">
                  {topic.titleMm}
                </h3>
                <div className="text-sm text-slate-500 font-medium mb-3">{topic.titleEn}</div>

                <p className="text-base sm:text-lg text-slate-600 line-clamp-3 leading-relaxed mb-5">
                  {topic.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onNavigateToSection(topic.id)}
                  className="inline-flex items-center gap-1.5 text-base font-semibold text-amber-700 hover:text-amber-800 transition-colors"
                >
                  <span>အပြည့်အစုံ ဖတ်ရှုရန်</span>
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => {
                    const fullText = topic.verses
                      .map((v) => `${v.heading ? v.heading + '\n' : ''}${v.myanmar || ''}\n${v.pali || ''}`)
                      .join('\n\n');
                    onCopyText(fullText, topic.id);
                  }}
                  title="စာသားကူးယူရန်"
                  className="p-2 rounded-lg text-slate-400 hover:text-amber-700 hover:bg-amber-50 transition-colors"
                >
                  {copiedId === topic.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 text-slate-500">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-medium text-slate-700">ရှာမတွေ့ပါ</p>
            <p className="text-xs text-slate-500 mt-1">အခြား အမည် သို့မဟုတ် စာလုံးဖြင့် ပြန်လည်ရှာဖွေကြည့်ပါ</p>
          </div>
        )}
      </div>
    </section>
  );
}
