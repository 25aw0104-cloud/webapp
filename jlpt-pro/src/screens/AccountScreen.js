import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getAccount, saveAccount } from '../utils/storage';
import { Colors } from '../utils/colors';

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

export default function AccountScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [targetLevel, setTargetLevel] = useState('N2');

  useEffect(() => {
    getAccount().then((a) => {
      setName(a.name || '');
      setEmail(a.email || '');
      setTargetLevel(a.targetLevel || 'N2');
    });
  }, []);

  async function handleSave() {
    await saveAccount({ name, email, targetLevel });
    Alert.alert('保存しました', 'アカウント情報を更新しました。', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <View style={styles.navRow}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>アカウント編集</Text>
          </View>
        </LinearGradient>

        <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
          {/* アバター */}
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}><Text style={{ fontSize: 36 }}>👤</Text></View>
            <Text style={styles.avatarLabel}>写真を変更</Text>
          </View>

          {/* フォーム */}
          <Text style={styles.formLabel}>ユーザー名</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="田中 太郎"
            placeholderTextColor={Colors.textMuted}
          />

          <Text style={styles.formLabel}>メールアドレス</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="example@email.com"
            placeholderTextColor={Colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.formLabel}>学習目標レベル</Text>
          <View style={styles.levelRow}>
            {LEVELS.map((lv) => (
              <TouchableOpacity
                key={lv}
                style={[styles.lvBtn, targetLevel === lv && styles.lvBtnActive]}
                onPress={() => setTargetLevel(lv)}
                activeOpacity={0.8}
              >
                <Text style={[styles.lvBtnText, targetLevel === lv && styles.lvBtnTextActive]}>{lv}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.9}>
            <Text style={styles.saveBtnText}>保存する</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 24 },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 22, color: 'white', lineHeight: 26 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: 'white' },
  scroll: { flex: 1 },
  avatarWrap: { alignItems: 'center', gap: 8, marginBottom: 24 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  avatarLabel: { fontSize: 13, fontWeight: '600', color: '#4F46E5' },
  formLabel: { fontSize: 11, fontWeight: '700', color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8, marginTop: 4 },
  input: {
    backgroundColor: 'white', borderRadius: 14, height: 50, paddingHorizontal: 16,
    fontSize: 15, color: Colors.textPrimary, marginBottom: 16,
    borderWidth: 1.5, borderColor: Colors.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  levelRow: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  lvBtn: {
    flex: 1, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'white', borderWidth: 1.5, borderColor: Colors.border,
  },
  lvBtnActive: { backgroundColor: '#4F46E5', borderColor: '#4F46E5' },
  lvBtnText: { fontSize: 13, fontWeight: '700', color: Colors.textSecondary },
  lvBtnTextActive: { color: 'white' },
  saveBtn: {
    backgroundColor: '#4F46E5', borderRadius: 16, height: 54,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 4,
  },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: 'white' },
});
