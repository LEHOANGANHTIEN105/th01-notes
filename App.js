import React, { useMemo, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

const initialNotes = [
  {
    id: 'note-1',
    title: 'Chào mừng đến với Notes',
    content: 'Đây là ứng dụng ghi chú TH01. Bạn có thể tạo ghi chú mới, xem chi tiết, chỉnh sửa hoặc xóa ghi chú.',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'note-2',
    title: 'Việc cần làm hôm nay',
    content: '1. Hoàn thành bài thực hành React Native.\\n2. Chạy thử ứng dụng trên điện thoại.\\n3. Đẩy mã nguồn lên GitHub.',
    updatedAt: new Date().toISOString(),
  },
];

export default function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [screen, setScreen] = useState('list');
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  const selectedNote = useMemo(
    () => notes.find((note) => note.id === selectedNoteId) || null,
    [notes, selectedNoteId]
  );

  const openCreate = () => {
    setSelectedNoteId(null);
    setScreen('form');
  };

  const openNote = (id) => {
    setSelectedNoteId(id);
    setScreen('detail');
  };

  const openEdit = () => {
    if (selectedNote) setScreen('form');
  };

  const saveNote = ({ title, content }) => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) return false;

    if (selectedNoteId) {
      setNotes((current) =>
        current.map((note) =>
          note.id === selectedNoteId
            ? { ...note, title: cleanTitle, content: cleanContent, updatedAt: new Date().toISOString() }
            : note
        )
      );
      setScreen('detail');
    } else {
      const newNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: cleanTitle,
        content: cleanContent,
        updatedAt: new Date().toISOString(),
      };
      setNotes((current) => [newNote, ...current]);
      setSelectedNoteId(newNote.id);
      setScreen('detail');
    }
    return true;
  };

  const deleteNote = (id) => {
    setNotes((current) => current.filter((note) => note.id !== id));
    setSelectedNoteId(null);
    setScreen('list');
  };

  const goBack = () => {
    if (screen === 'form' && selectedNoteId) setScreen('detail');
    else setScreen('list');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F7F2" />
      <View style={styles.container}>
        {screen === 'list' && (
          <NotesListScreen notes={notes} onCreate={openCreate} onOpen={openNote} />
        )}
        {screen === 'detail' && selectedNote && (
          <NoteDetailScreen note={selectedNote} onBack={goBack} onEdit={openEdit} onDelete={deleteNote} />
        )}
        {screen === 'form' && (
          <NoteFormScreen
            key={selectedNoteId || 'new-note'}
            note={selectedNote}
            onBack={goBack}
            onSave={saveNote}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F7F2' },
  container: { flex: 1, width: '100%', maxWidth: 720, alignSelf: 'center' },
});