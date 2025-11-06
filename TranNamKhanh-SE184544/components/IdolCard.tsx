import { Link } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function IdolCard({ item }: { item: any }) {
  return (
    <Link href={{ pathname: '/(tabs)/[id]', params: { id: item.id } }} asChild>
      <TouchableOpacity style={styles.item}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          {!!item.description && <Text numberOfLines={1} style={styles.desc}>{item.description}</Text>}
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fafafa', borderRadius: 10, padding: 10, marginBottom: 8 },
  avatar: { width: 64, height: 64, borderRadius: 32, marginRight: 12 },
  name: { fontSize: 16, fontWeight: '600' },
  desc: { fontSize: 12, color: '#666', marginTop: 2 },
});