import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import NoteCard from '../components/NoteCard';

export default function NotesListScreen({ notes, onCreate, onOpen }) {
  const [keyword, setKeyword] = useState('');
  const filteredNotes = useMemo(() => {
    const query = keyword.trim().toLocaleLowerCase('vi');
    if (!query) return notes;
    return notes.filter((note) =>
      `${note.title} ${note.content}`.toLocaleLowerCase('vi').includes(query)
    );
  }, [notes, keyword]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>KHÔNG GIAN CỦA BẠN</Text>
          <Text style={styles.heading}>Ghi chú</Text>
          <Text style={styles.subtitle}>{notes.length} ghi chú của bạn</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Tạo ghi chú mới" onPress={onCreate} style={styles.addButton}>
          <Text style={styles.addText}>＋</Text>
        </Pressable>
      </View>

      <TextInput
        value={keyword}
        onChangeText={setKeyword}
        placeholder="Tìm trong ghi chú..."
        placeholderTextColor="#92988E"
        style={styles.search}
        returnKeyType="search"
        clearButtonMode="while-editing"
        accessibilityLabel="Tìm kiếm ghi chú"
      />

      {filteredNotes.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>{notes.length === 0 ? '✎' : '⌕'}</Text>
          <Text style={styles.emptyTitle}>{notes.length === 0 ? 'Chưa có ghi chú nào' : 'Không tìm thấy ghi chú'}</Text>
          <Text style={styles.emptyText}>
            {notes.length === 0 ? 'Tạo ghi chú đầu tiên để lưu lại ý tưởng của bạn.' : 'Thử một từ khóa khác nhé.'}
          </Text>
          {notes.length === 0 && (
            <Pressable onPress={onCreate} style={styles.emptyButton}>
              <Text style={styles.emptyButtonText}>Tạo ghi chú</Text>
            </Pressable>
          )}
        </View>
      ) : (
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <NoteCard note={item} index={index} onPress={() => onOpen(item.id)} />
          )}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}
      <Text style={styles.footer}>GHI LẠI ĐIỀU QUAN TRỌNG · MỖI NGÀY</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 28 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 },
  eyebrow: { color: '#788273', fontSize: 10, fontWeight: '700', letterSpacing: 2 },
  heading: { color: '#20251F', fontSize: 34, fontWeight: '800', marginTop: 5 },
  subtitle: { color: '#7B8278', fontSize: 13, marginTop: 4 },
  addButton: { width: 52, height: 52, borderRadius: 18, backgroundColor: '#344B38', alignItems: 'center', justifyContent: 'center' },
  addText: { color: '#FFFFFF', fontSize: 30, lineHeight: 34, fontWeight: '300' },
  search: { height: 50, backgroundColor: '#FFFFFF', borderRadius: 15, paddingHorizontal: 16, color: '#20251F', fontSize: 14, marginBottom: 18, borderWidth: 1, borderColor: '#ECEDE7' },
  list: { paddingBottom: 20 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 45 },
  emptyIcon: { fontSize: 42, color: '#8A9A83', marginBottom: 12 },
  emptyTitle: { color: '#273027', fontSize: 19, fontWeight: '700' },
  emptyText: { color: '#81877E', textAlign: 'center', lineHeight: 21, marginTop: 8 },
  emptyButton: { backgroundColor: '#344B38', borderRadius: 13, paddingHorizontal: 20, paddingVertical: 12, marginTop: 18 },
  emptyButtonText: { color: '#FFFFFF', fontWeight: '700' },
  footer: { textAlign: 'center', color: '#A1A69D', fontSize: 9, letterSpacing: 1.6, paddingVertical: 13 },
});