export interface MediaMeta {
  label: string;
  has_file: boolean;
  mime: string | null;
  bytes: number | null;
}

export interface Teacher {
  id: string;
  name: string;
  title: string | null;
  biography: string | null;
  profile_image: string | null; // data URI on detail, absent on list
  audios_count?: number;
  audios?: Audio[];
  media?: Record<string, MediaMeta>;
  created_at: string;
  updated_at: string;
}

export interface Audio {
  id: string;
  teacher_id: string;
  title: string;
  category: string;
  file_path?: string | null; // data URI on detail only
  duration: number | null;
  description: string | null;
  teacher?: Teacher;
  media?: Record<string, MediaMeta>;
  created_at: string;
  updated_at: string;
}

export interface Book {
  id: string;
  teacher_id: string;
  title: string;
  pdf_path?: string | null; // data URI on detail only
  cover_image?: string | null; // data URI on detail only
  description: string | null;
  teacher?: Teacher;
  media?: Record<string, MediaMeta>;
  created_at: string;
  updated_at: string;
}

export interface Devotion {
  id: string;
  title: string;
  category: string;
  content: string;
  audio_url?: string | null; // data URI on detail only
  order: number;
  media?: Record<string, MediaMeta>;
  created_at: string;
  updated_at: string;
}

export interface Paginated<T> {
  current_page: number;
  data: T[];
  first_page_url: string | null;
  last_page: number;
  next_page_url: string | null;
  prev_page_url: string | null;
  per_page: number;
  total: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  roles?: { name: string }[];
  permissions?: { name: string }[];
}

export type TabKey = 'teachers' | 'audios' | 'books' | 'devotions';
