import { getFavoriteIds, toggleFavorite as toggleFavDb } from '@/storage/db';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Ctx = {
  favoriteIds: Set<string>;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void; // optimistic
};

const FavoritesContext = createContext<Ctx | null>(null);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ids, setIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setIds(new Set(getFavoriteIds()));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      favoriteIds: ids,
      isFavorite: (id) => ids.has(id),
      toggleFavorite: (id) => {
        // optimistic: update memory first
        setIds((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id); else next.add(id);
          return next;
        });
        // persist
        const nowFav = toggleFavDb(id);
        // ensure memory matches DB outcome
        setIds((prev) => {
          const next = new Set(prev);
          if (nowFav) next.add(id); else next.delete(id);
          return next;
        });
      },
    }),
    [ids]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be inside FavoritesProvider');
  return ctx;
}