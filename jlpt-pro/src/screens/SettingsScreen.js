import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getAccount, getSettings } from '../utils/storage';
import { useAuth } from '../context/AuthContext';
import { Colors } from '../utils/colors';

const MENUS = [
  {
    section: 'アカウント',
    items: [{ key: 'Account', icon: '👤', label: 'アカウント編集', sub: '名前・メール・パスワード', bg: '#EEF2FF' }],
  },
  {
    section: '設定',
    items: [
      { key: 'Language', icon: '🌐', label: '言語選択', sub: null, bg: '#F0FDF4' },
      { key: 'Notification', icon: '🔔', label: '通知設定', sub: '学習リマインダー ON', bg: '#FFF7ED' },
    ],
  },
  {
    section: 'その他',
    items: [
      { key: 'info', icon: 'ℹ️', label: 'アプリについて', sub: 'バージョン 1.0.0', bg: '#F8FAFF' },
    ],
  },
];

export default function SettingsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const [account, setAccount] = useState({ name: '田中 太郎', email: 'tanaka@example.com' });
  const [settings, setSettings] = useState(null);

  useFocusEffect(
    useCallback(() => {
      getAccount().then(setAccount);
      getSettings().then(setSettings);
    }, [])
  );

  function handleMenu(key) {
    if (key === 'info') return;
    navigation.navigate(key);
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.profileRow}>
          <View style={styles.avatar}><Text style={{ fontSize: 26 }}>👤</Text></View>
          <View>
            <Text style={styles.profileName}>{account.name}</Text>
            <Text style={styles.profileEmail}>{account.email}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {MENUS.map((group) => (
          <View key={group.section} style={{ marginBottom: 20 }}>
            <Text style={styles.sectionLabel}>{group.section}</Text>
            <View style={styles.listGroup}>
              {group.items.map((item, i) => (
                <TouchableOpacity
                  key={item.key}
                  style={[styles.listItem, i < group.items.length - 1 && styles.listBorder]}
                  onPress={() => handleMenu(item.key)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.listIcon, { backgroundColor: item.bg }]}>
                    <Text style={{ fontSize: 18 }}>{item.icon}</Text>
                  </View>
                  <View style={styles.listInfo}>
                    <Text style={styles.listTitle}>{item.label}</Text>
                    {item.sub && <Text style={styles.listSub}>{item.sub}</Text>}
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* ログアウト */}
        <View style={styles.listGroup}>
          <TouchableOpacity
            style={styles.listItem}
            activeOpacity={0.8}
            onPress={() =>
              Alert.alert('ログアウト', 'ログアウトしますか？', [
                { text: 'キャンセル', style: 'cancel' },
                { text: 'ログアウト', style: 'destructive', onPress: logout },
              ])
            }
          >
            <View style={[styles.listIcon, { backgroundColor: '#FEF2F2' }]}>
              <Text style={{ fontSize: 18 }}>🚪</Text>
            </View>
            <View style={styles.listInfo}>
              <Text style={[styles.listTitle, { color: '#EF4444' }]}>ログアウト</Text>
              <Text style={styles.listSub}>{user?.email || ''}</Text>
            </View>
            <Text style={[styles.arrow, { color: '#EF4444' }]}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 24 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  profileName: { fontSize: 16, fontWeight: '700', color: 'white' },
  profileEmail: { fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
  scroll: { flex: 1 },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: Colors.textMuted, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8 },
  listGroup: {
    backgroundColor: 'white', borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  listBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  listIcon: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  listInfo: { flex: 1 },
  listTitle: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  listSub: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  arrow: { fontSize: 20, color: Colors.textMuted },
});
