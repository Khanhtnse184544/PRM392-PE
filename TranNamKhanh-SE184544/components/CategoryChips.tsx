import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CategoryChips({
  categories,
  selected,
  onSelect,
}: {
  categories: string[];
  selected: string;
  onSelect: (c: string) => void;
}) {
  return (
    <View style={styles.row}>
      {categories.map((c) => (
        <TouchableOpacity key={c} onPress={() => onSelect(c)} style={[styles.chip, selected === c && styles.active]}>
          <Text style={[styles.txt, selected === c && styles.txtActive]}>{c}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 10 },
  chip: { backgroundColor: '#eee', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, margin: 4 },
  active: { backgroundColor: '#007AFF' },
  txt: { color: '#333' },
  txtActive: { color: '#fff' },
});