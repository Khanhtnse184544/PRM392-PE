import { API_URL } from '@/constants/api';
import { getAllIdols, getIdolById, upsertIdols } from '@/storage/db';

export type Idol = {
  id: string;
  name: string;
  avatar?: string;
  description?: string;
  category?: string; // derived from first letter of name
};

function withCategory(row: any): Idol {
  const cat = row.name?.[0]?.toUpperCase?.() ?? 'Other';
  return { ...row, category: cat };
}

export async function refreshFromNetwork(): Promise<Idol[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Network error');
  const data = (await res.json()) as any[];
  const rows = data.map((d) => withCategory({
    id: String(d.id),
    name: d.name,
    avatar: d.avatar,
    description: d.description ?? d.bio ?? d.about ?? '',
  }));
  upsertIdols(rows);
  return rows;
}

export function loadAllFromDb() {
  return getAllIdols();
}

export function loadOneFromDb(id: string) {
  return getIdolById(id);
}