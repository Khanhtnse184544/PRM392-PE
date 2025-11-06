import { FavoritesProvider } from '@/context/FavoritesContext';
import { initDb } from '@/storage/db';
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';

export default function RootLayout() {
  useEffect(() => {
    // Gọi khi app khởi động lần đầu
    initDb();
  }, []);

  return (
    <FavoritesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </FavoritesProvider>
  );
}
