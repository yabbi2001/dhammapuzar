import { create } from 'zustand';
import type { Audio, AuthUser, TabKey } from './types';

interface PlayerState {
  current: Audio | null;
  src: string | null; // resolved data-URI after detail fetch
  loadingSrc: boolean;
  isPlaying: boolean;
  setTrack: (audio: Audio | null, src?: string | null) => void;
  setSrc: (src: string | null, loading?: boolean) => void;
  setPlaying: (v: boolean) => void;
}

export const usePlayer = create<PlayerState>((set) => ({
  current: null,
  src: null,
  loadingSrc: false,
  isPlaying: false,
  setTrack: (audio, src = null) =>
    set({ current: audio, src, loadingSrc: src == null && audio != null, isPlaying: false }),
  setSrc: (src, loading = false) => set({ src, loadingSrc: loading }),
  setPlaying: (v) => set({ isPlaying: v }),
}));

interface SessionState {
  user: AuthUser | null;
  tab: TabKey;
  query: string;
  teacherFilter: string;
  categoryFilter: string;
  lang: 'mm' | 'en';
  setUser: (u: AuthUser | null) => void;
  setTab: (t: TabKey) => void;
  setQuery: (q: string) => void;
  setTeacherFilter: (id: string) => void;
  setCategoryFilter: (c: string) => void;
  setLang: (lang: 'mm' | 'en') => void;
}

export const useSession = create<SessionState>((set) => ({
  user: null,
  tab: 'audios',
  query: '',
  teacherFilter: '',
  categoryFilter: '',
  lang: 'mm',
  setUser: (user) => set({ user }),
  setTab: (tab) => set({ tab, query: '' }),
  setQuery: (query) => set({ query }),
  setTeacherFilter: (teacherFilter) => set({ teacherFilter }),
  setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
  setLang: (lang) => set({ lang }),
}));
