import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

export function GlassCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass-card rounded-2xl ${className}`}>{children}</div>;
}

export function Loading({ label = 'တင်နေသည်…' }: { label?: string }) {
  return (
    <div className="glass-card-pill rounded-2xl p-10 flex flex-col items-center gap-3 text-slate-600">
      <Loader2 className="animate-spin" size={28} />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="glass-card-pill rounded-2xl p-10 text-center">
      <p className="text-lg font-semibold text-slate-800">{title}</p>
      {hint && <p className="text-sm text-slate-500 mt-1">{hint}</p>}
    </div>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="glass-card-pill rounded-2xl p-8 text-center border-red-400/30">
      <p className="text-red-600 text-sm">API error: {message}</p>
      <button onClick={onRetry} className="btn-ghost-light rounded-xl px-4 py-2 text-sm mt-3">
        ပြန်ကြိုးစားမည် · Retry
      </button>
    </div>
  );
}

export function Pager({
  page,
  lastPage,
  total,
  onPage,
}: {
  page: number;
  lastPage: number;
  total: number;
  onPage: (p: number) => void;
}) {
  if (lastPage <= 1) return null;
  return (
    <div className="glass-card-pill rounded-2xl px-4 py-3 flex items-center justify-between text-sm">
      <span className="text-slate-500">
        စာမျက်နှာ {page} / {lastPage} · စုစုပေါင်း {total}
      </span>
      <div className="flex gap-2">
        <button
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
          className="btn-ghost-light rounded-xl p-2 disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          disabled={page >= lastPage}
          onClick={() => onPage(page + 1)}
          className="btn-ghost-light rounded-xl p-2 disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

export function Avatar({ src, name, size = 56 }: { src?: string | null; name: string; size?: number }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className="rounded-2xl object-cover shrink-0 border border-slate-200"
        style={{ width: size, height: size }}
      />
    );
  }
  const initial = (name || '?').trim().charAt(0);
  return (
    <div
      className="rounded-2xl shrink-0 grid place-items-center font-bold text-xl text-[#fff7ed]"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg,#059669,#10b981)',
      }}
    >
      {initial}
    </div>
  );
}
