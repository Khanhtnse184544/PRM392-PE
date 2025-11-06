import CategoryChips from '@/components/CategoryChips';
import IdolCard from '@/components/IdolCard';
import SearchBar from '@/components/SearchBar';
import { loadAllFromDb, refreshFromNetwork } from '@/services/idolService';
import { getCategories } from '@/storage/db';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [netTried, setNetTried] = useState(false);
  const [error, setError] = useState('');
  const [rows, setRows] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [cats, setCats] = useState<string[]>(['All']);

  const filtered = useMemo(() => {
    return rows.filter((r) => (cat === 'All' || r.category === cat) && r.name.toLowerCase().includes(q.toLowerCase()));
  }, [rows, q, cat]);

  const loadLocal = () => {
    const local = loadAllFromDb();
    setRows(local);
    setCats(getCategories());
  };

  useEffect(() => {
    // 1) Load from DB first
    loadLocal();
    setLoading(false);
    // 2) Try to refresh from network; cache to DB; then reload from DB
    (async () => {
      try {
        await refreshFromNetwork();
        loadLocal();
        setError('');
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (e) {
        if (rows.length === 0) setError('Could not load data. Please check your connection.');
      } finally {
        setNetTried(true);
      }
    })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <View style={styles.center}><ActivityIndicator size="large"/><Text style={{marginTop:8}}>Loading…</Text></View>
    );
  }

  if (error && rows.length === 0 && netTried) {
    return (
      <View style={styles.center}><Text style={{ color: 'red' }}>{error}</Text></View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tran Nam Khanh - SE184544</Text>
      <SearchBar value={q} onChange={setQ} />
      <CategoryChips categories={cats} selected={cat} onSelect={setCat} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <IdolCard item={item} />}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
});