import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSettings, saveSettings } from '../utils/storage';
import { Colors } from '../utils/colors';

const LANGUAGES = [
  { key: 'ja', flag: '🇯🇵', label: '日本語' },
  { key: 'en', flag: '🇺🇸', label: 'English' },
  { key: 'zh-TW', flag: '🇹🇼', label: '繁體中文' },
  { key: 'zh-CN', flag: '🇨🇳', label: '简体中文' },
  { key: 'ko', flag: '🇰🇷', label: '한국어' },
  { key: 'es', flag: '🇪🇸', label: 'Español' },
];

export default function LanguageScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState('ja');

  useEffect(() => {
    getSettings().then((s) => setSelected(s?.language || 'ja'));
  }, []);

  async function handleSelect(key) {
    setSelected(key);
    const s = await getSettings();
    await saveSettings({ ...s, language: key });
    Alert.alert('言語を変更しました', LANGUAGES.find((l) => l.key === key)?.label + ' に設定しました。', [
      { text: 'OK' },
    ]);
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>言語選択</Text>
            <Text style={styles.headerSub}>UI言語を選択してください</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false}>
        <View style={styles.listGroup}>
          {LANGUAGES.map((lang, i) => (
            <TouchableOpacity
              key={lang.key}
              style={[styles.langRow, i < LANGUAGES.length - 1 && styles.langBorder]}
              onPress={() => handleSelect(lang.key)}
              activeOpacity={0.8}
            >
              <Text style={styles.flag}>{lang.flag}</Text>
              <Text style={styles.langLabel}>{lang.label}</Text>
              {selected === lang.key && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 24 },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 22, color: 'white', lineHeight: 26 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: 'white' },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  scroll: { flex: 1 },
  listGroup: {
    backgroundColor: 'white', borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  langRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  langBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  flag: { fontSize: 22 },
  langLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  checkmark: { fontSize: 18, color: '#4F46E5', fontWeight: '700' },
});
