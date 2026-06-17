import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSettings, saveSettings } from '../utils/storage';
import { Colors } from '../utils/colors';

const TOGGLES = [
  { key: 'studyReminder', icon: '📚', label: '学習リマインダー', sub: '毎日の学習をお知らせ' },
  { key: 'battleRequest', icon: '⚔️', label: '対戦リクエスト', sub: '友達からの挑戦を受け取る' },
  { key: 'scoreUpdate', icon: '📊', label: 'スコア更新', sub: '週間ランキングのお知らせ' },
  { key: 'goalAchieved', icon: '🏆', label: '目標達成通知', sub: 'マイルストーン達成をお知らせ' },
  { key: 'newFeatures', icon: '✨', label: '新機能のお知らせ', sub: 'アップデート情報' },
];

export default function NotificationScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [notifs, setNotifs] = useState({
    studyReminder: true,
    battleRequest: true,
    scoreUpdate: false,
    goalAchieved: true,
    newFeatures: false,
  });

  useEffect(() => {
    getSettings().then((s) => {
      if (s?.notifications) setNotifs(s.notifications);
    });
  }, []);

  async function toggle(key) {
    const updated = { ...notifs, [key]: !notifs[key] };
    setNotifs(updated);
    const s = await getSettings();
    await saveSettings({ ...s, notifications: updated });
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>通知設定</Text>
            <Text style={styles.headerSub}>学習リマインダーの管理</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <View style={styles.listGroup}>
          {TOGGLES.map((item, i) => (
            <View key={item.key} style={[styles.row, i < TOGGLES.length - 1 && styles.rowBorder]}>
              <View style={[styles.icon, { backgroundColor: '#EEF2FF' }]}>
                <Text style={{ fontSize: 18 }}>{item.icon}</Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.rowTitle}>{item.label}</Text>
                <Text style={styles.rowSub}>{item.sub}</Text>
              </View>
              <Switch
                value={notifs[item.key]}
                onValueChange={() => toggle(item.key)}
                trackColor={{ false: Colors.border, true: '#4F46E5' }}
                thumbColor="white"
                ios_backgroundColor={Colors.border}
              />
            </View>
          ))}
        </View>

        <View style={styles.reminderBox}>
          <Text style={styles.reminderTitle}>⏰ リマインダー時刻</Text>
          <Text style={styles.reminderTime}>毎日 20:00</Text>
        </View>

        <TouchableOpacity style={styles.timeBtn} activeOpacity={0.9}>
          <Text style={styles.timeBtnText}>時刻を変更する</Text>
        </TouchableOpacity>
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
    backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  icon: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1 },
  rowTitle: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  rowSub: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  reminderBox: {
    backgroundColor: 'white', borderRadius: 14, padding: 16, marginBottom: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  reminderTitle: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  reminderTime: { fontSize: 16, fontWeight: '800', color: '#4F46E5' },
  timeBtn: {
    backgroundColor: '#4F46E5', borderRadius: 16, height: 52,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 4,
  },
  timeBtnText: { fontSize: 15, fontWeight: '700', color: 'white' },
});
