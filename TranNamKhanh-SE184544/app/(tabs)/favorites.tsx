import CategoryChips from '@/components/CategoryChips';
import IdolCard from '@/components/IdolCard';
import SearchBar from '@/components/SearchBar';
import { useFavorites } from '@/context/FavoritesContext';
import { getFavoriteIdols } from '@/storage/db';
import { useFocusEffect } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FavoritesScreen() {
  const { favoriteIds } = useFavorites(); // triggers re-render on toggle
  const [rows, setRows] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');

  const cats = useMemo(() => {
    const unique = Array.from(new Set(rows.map((r) => r.category))).filter(Boolean).sort();
    return ['All', ...unique];
  }, [rows]);

  useFocusEffect(
    React.useCallback(() => {
      setRows(getFavoriteIdols());
    }, [favoriteIds])
  );

  const filtered = useMemo(() => rows.filter((r) => (cat === 'All' || r.category === cat) && r.name.toLowerCase().includes(q.toLowerCase())), [rows, q, cat]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Favorites</Text>
      {rows.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text>You have no favorites yet</Text>
        </View>
      ) : (
        <>
          <SearchBar value={q} onChange={setQ} />
          <CategoryChips categories={cats} selected={cat} onSelect={setCat} />
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <IdolCard item={item} />}
            contentContainerStyle={{ paddingBottom: 24 }}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
});