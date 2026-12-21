import { useQuery } from '@tanstack/react-query';
import {
  fetchAudio,
  fetchAudios,
  fetchBook,
  fetchBooks,
  fetchDevotion,
  fetchDevotions,
  fetchTeacher,
  fetchTeachers,
} from './lib/api';

export function useTeachers(page: number, q: string) {
  return useQuery({ queryKey: ['teachers', page, q], queryFn: () => fetchTeachers(page, q) });
}
export function useTeacher(id: string | null) {
  return useQuery({
    queryKey: ['teacher', id],
    queryFn: () => fetchTeacher(id!),
    enabled: !!id,
  });
}
export function useAudios(page: number, teacher_id: string, category: string) {
  return useQuery({
    queryKey: ['audios', page, teacher_id, category],
    queryFn: () => fetchAudios(page, { teacher_id, category }),
  });
}
export function useAudio(id: string | null) {
  return useQuery({ queryKey: ['audio', id], queryFn: () => fetchAudio(id!), enabled: !!id });
}
export function useBooks(page: number, q: string, teacher_id: string) {
  return useQuery({
    queryKey: ['books', page, q, teacher_id],
    queryFn: () => fetchBooks(page, { q, teacher_id }),
  });
}
export function useBook(id: string | null) {
  return useQuery({ queryKey: ['book', id], queryFn: () => fetchBook(id!), enabled: !!id });
}
export function useDevotions(page: number) {
  return useQuery({ queryKey: ['devotions', page], queryFn: () => fetchDevotions(page) });
}
export function useDevotion(id: string | null) {
  return useQuery({
    queryKey: ['devotion', id],
    queryFn: () => fetchDevotion(id!),
    enabled: !!id,
  });
}
