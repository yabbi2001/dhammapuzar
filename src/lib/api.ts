import axios from 'axios';
import type { Audio, Book, Devotion, Paginated, Teacher, AuthUser } from '../types';

export const API_BASE =
  (import.meta as unknown as { env: Record<string, string> }).env.VITE_API_BASE_URL ??
  'http://localhost:8000/api/v1';

export const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dhamma_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function setToken(token: string | null) {
  if (token) localStorage.setItem('dhamma_token', token);
  else localStorage.removeItem('dhamma_token');
}

// ---- content (public reads, paginated 10/page) ----
export async function fetchTeachers(page = 1, q = ''): Promise<Paginated<Teacher>> {
  const { data } = await api.get('/teachers', { params: { page, q: q || undefined } });
  return data;
}
export async function fetchTeacher(id: string): Promise<Teacher> {
  const { data } = await api.get(`/teachers/${id}`);
  return data;
}

export async function fetchAudios(
  page = 1,
  opts: { teacher_id?: string; category?: string } = {},
): Promise<Paginated<Audio>> {
  const { data } = await api.get('/audios', {
    params: { page, teacher_id: opts.teacher_id || undefined, category: opts.category || undefined },
  });
  return data;
}
export async function fetchAudio(id: string): Promise<Audio> {
  const { data } = await api.get(`/audios/${id}`);
  return data;
}

export async function fetchBooks(
  page = 1,
  opts: { q?: string; teacher_id?: string } = {},
): Promise<Paginated<Book>> {
  const { data } = await api.get('/books', {
    params: { page, q: opts.q || undefined, teacher_id: opts.teacher_id || undefined },
  });
  return data;
}
export async function fetchBook(id: string): Promise<Book> {
  const { data } = await api.get(`/books/${id}`);
  return data;
}

export async function fetchDevotions(page = 1): Promise<Paginated<Devotion>> {
  const { data } = await api.get('/devotions', { params: { page } });
  return data;
}
export async function fetchDevotion(id: string): Promise<Devotion> {
  const { data } = await api.get(`/devotions/${id}`);
  return data;
}

// ---- auth ----
export async function register(payload: {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}): Promise<{ user: AuthUser; token: string }> {
  const { data } = await api.post('/register', payload);
  return data;
}
export async function login(email: string, password: string): Promise<{ user: AuthUser; token: string }> {
  const { data } = await api.post('/login', { email, password });
  return data;
}
export async function me(): Promise<AuthUser> {
  const { data } = await api.get('/me');
  return data;
}
export async function logout(): Promise<void> {
  await api.post('/logout');
}

export function formatDuration(totalSeconds: number | null | undefined): string {
  if (totalSeconds == null) return '—';
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  if (m >= 60) return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes == null) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
