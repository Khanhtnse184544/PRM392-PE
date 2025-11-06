import { useFavorites } from '@/context/FavoritesContext';
import { loadOneFromDb, refreshFromNetwork } from '@/services/idolService';
import { Link, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [item, setItem] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    if (!id) return;
    // 1) Load from DB immediately
    const local = loadOneFromDb(String(id));
    if (local) setItem(local);
    setLoading(false);
    // 2) Refresh network for this record to keep fresh
    (async () => {
      try { await refreshFromNetwork(); const newer = loadOneFromDb(String(id)); if (newer) setItem(newer); } catch {}
    })();
  }, [id]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large"/></View>;
  if (!item) return <View style={styles.center}><Text>Data not found</Text></View>;

  const fav = isFavorite(item.id);

  return (
    <SafeAreaView style={styles.container}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <Text style={styles.name}>{item.name}</Text>
      {!!item.description && <Text style={styles.desc}>{item.description}</Text>}

      <TouchableOpacity onPress={() => toggleFavorite(item.id)} style={[styles.favBtn, fav && styles.favOn]}>
        <Text style={[styles.favTxt, fav && styles.favTxtOn]}>{fav ? '★ Favorited' : '☆ Add to favorites'}</Text>
      </TouchableOpacity>

      <Link href="/(tabs)" style={styles.back}>← Back</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 200, height: 200, borderRadius: 100, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: '800', marginBottom: 8, textAlign: 'center' },
  desc: { fontSize: 14, color: '#444', textAlign: 'center', marginBottom: 16 },
  favBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: '#eee', marginBottom: 16 },
  favOn: { backgroundColor: '#FFD54F' },
  favTxt: { fontWeight: '700', color: '#333' },
  favTxtOn: { color: '#000' },
  back: { color: '#007AFF', fontSize: 16 },
});