import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function NoteCard({ note, onPress, index = 0 }) {
  const colors = ['#E9F1E7', '#F8EBDD', '#EAE9F6', '#F7E8EA'];
  const backgroundColor = colors[index % colors.length];
  const preview = note.content.replace(/\s+/g, ' ').trim();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Mở ghi chú ${note.title}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, { backgroundColor }, pressed && styles.pressed]}
    >
      <View style={styles.topRow}>
        <Text style={styles.title} numberOfLines={2}>{note.title}</Text>
        <Text style={styles.arrow}>↗</Text>
      </View>
      <Text style={styles.preview} numberOfLines={3}>{preview}</Text>
      <Text style={styles.date}>
        {new Date(note.updatedAt).toLocaleDateString('vi-VN')}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, padding: 18, minHeight: 150, justifyContent: 'space-between' },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  title: { flex: 1, color: '#20251F', fontSize: 17, fontWeight: '700', lineHeight: 23 },
  arrow: { color: '#53634F', fontSize: 20, fontWeight: '600' },
  preview: { color: '#596157', fontSize: 14, lineHeight: 21, marginTop: 12 },
  date: { color: '#788074', fontSize: 11, marginTop: 14 },
});