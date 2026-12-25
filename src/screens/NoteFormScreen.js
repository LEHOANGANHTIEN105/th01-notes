import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function NoteFormScreen({ note, onBack, onSave }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Thiếu tiêu đề', 'Vui lòng nhập tiêu đề ghi chú.');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Thiếu nội dung', 'Vui lòng nhập nội dung ghi chú.');
      return;
    }
    onSave({ title, content });
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.toolbar}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹  Quay lại</Text>
        </Pressable>
        <Pressable onPress={handleSave} style={styles.saveButton}>
          <Text style={styles.saveText}>Lưu ghi chú</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>{note ? 'CHỈNH SỬA' : 'GHI CHÚ MỚI'}</Text>
        <Text style={styles.heading}>{note ? 'Cập nhật ý tưởng' : 'Bạn đang nghĩ gì?'}</Text>
        <Text style={styles.helper}>Lưu lại những điều bạn muốn ghi nhớ.</Text>

        <Text style={styles.label}>TIÊU ĐỀ</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Ví dụ: Kế hoạch tuần này"
          placeholderTextColor="#A0A69C"
          style={styles.titleInput}
          maxLength={100}
          returnKeyType="next"
          accessibilityLabel="Tiêu đề ghi chú"
        />
        <Text style={styles.counter}>{title.length}/100</Text>

        <Text style={[styles.label, { marginTop: 25 }]}>NỘI DUNG</Text>
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="Viết nội dung ghi chú tại đây..."
          placeholderTextColor="#A0A69C"
          style={styles.contentInput}
          multiline
          textAlignVertical="top"
          maxLength={5000}
          accessibilityLabel="Nội dung ghi chú"
        />
        <Text style={styles.counter}>{content.length}/5000</Text>
        <Text style={styles.tip}>Mẹo: Tiêu đề và nội dung không được để trống hoặc chỉ chứa khoảng trắng.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 18 },
  toolbar: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { paddingVertical: 10, paddingRight: 10 },
  backText: { color: '#405B43', fontSize: 15, fontWeight: '600' },
  saveButton: { backgroundColor: '#344B38', borderRadius: 12, paddingHorizontal: 17, paddingVertical: 11 },
  saveText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  content: { paddingTop: 35, paddingBottom: 45 },
  eyebrow: { color: '#84917F', fontSize: 11, fontWeight: '700', letterSpacing: 2 },
  heading: { color: '#20251F', fontSize: 28, fontWeight: '800', marginTop: 12 },
  helper: { color: '#81877E', fontSize: 14, marginTop: 8, marginBottom: 32 },
  label: { color: '#697564', fontSize: 10, fontWeight: '800', letterSpacing: 1.7, marginBottom: 10 },
  titleInput: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8EAE3', borderRadius: 14, paddingHorizontal: 15, paddingVertical: 15, color: '#20251F', fontSize: 16, fontWeight: '600' },
  contentInput: { minHeight: 220, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8EAE3', borderRadius: 14, padding: 15, color: '#30382F', fontSize: 15, lineHeight: 24 },
  counter: { color: '#9AA095', fontSize: 10, textAlign: 'right', marginTop: 6 },
  tip: { color: '#8A9186', fontSize: 12, lineHeight: 19, marginTop: 24 },
});