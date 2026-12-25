
import React from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {

  const confirmDelete = () => {
    // Xử lý riêng cho trình duyệt Web
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Bạn có chắc chắn muốn xóa ghi chú này không?'
      );

      if (confirmed) {
        onDelete(note.id);
      }

      return;
    }

    // Xử lý cho iPhone và Android
    Alert.alert(
      'Xóa ghi chú?',
      'Ghi chú này sẽ bị xóa khỏi danh sách.',
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => onDelete(note.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <Pressable
          onPress={onBack}
          style={styles.backButton}
          accessibilityRole="button"
        >
          <Text style={styles.backText}>‹  Danh sách</Text>
        </Pressable>

        <View style={styles.actions}>
          <Pressable onPress={onEdit} style={styles.editButton}>
            <Text style={styles.editText}>Sửa</Text>
          </Pressable>

          <Pressable onPress={confirmDelete} style={styles.deleteButton}>
            <Text style={styles.deleteText}>Xóa</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>GHI CHÚ</Text>

        <Text style={styles.title}>{note.title}</Text>

        <Text style={styles.date}>
          Cập nhật {new Date(note.updatedAt).toLocaleString('vi-VN')}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.body}>{note.content}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 18,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 48,
  },
  backButton: {
    paddingVertical: 10,
    paddingRight: 10,
  },
  backText: {
    color: '#405B43',
    fontSize: 15,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#E7EDE4',
    borderRadius: 11,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },
  editText: {
    color: '#344B38',
    fontWeight: '700',
  },
  deleteButton: {
    backgroundColor: '#F8E9E7',
    borderRadius: 11,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },
  deleteText: {
    color: '#A8443B',
    fontWeight: '700',
  },
  content: {
    paddingTop: 38,
    paddingBottom: 40,
  },
  eyebrow: {
    color: '#84917F',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 14,
  },
  title: {
    color: '#20251F',
    fontSize: 31,
    lineHeight: 39,
    fontWeight: '800',
  },
  date: {
    color: '#92988E',
    fontSize: 12,
    marginTop: 13,
  },
  divider: {
    height: 1,
    backgroundColor: '#E4E7DF',
    marginVertical: 25,
  },
  body: {
    color: '#424A40',
    fontSize: 16,
    lineHeight: 28,
  },
});