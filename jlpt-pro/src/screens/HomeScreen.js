import React, { useState, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getScores, getAccount } from '../utils/storage';
import { Colors, LevelColors } from '../utils/colors';

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [scores, setScores] = useState([]);
  const [account, setAccount] = useState({ name: '田中 太郎' });

  useFocusEffect(
    useCallback(() => {
      getScores().then(setScores);
      getAccount().then(setAccount);
    }, [])
  );

  const recent = scores.slice(0, 3);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#4F46E5', '#7C3AED']}
        style={[styles.header, { paddingTop: insets.top + 8 }]}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>こんにちは 👋</Text>
            <Text style={styles.userName}>{account.name} さん</Text>
          </View>
          <View style={styles.avatarCircle}>
            <Text style={{ fontSize: 24 }}>👤</Text>
          </View>
        </View>
        <Text style={styles.appName}>語彙マスター</Text>
        <Text style={styles.appSub}>日本語能力試験対策アプリ</Text>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* モード選択 */}
        <Text style={styles.sectionTitle}>モードを選択</Text>

        <TouchableOpacity
          style={styles.modeCard}
          onPress={() => navigation.navigate('TestMode')}
          activeOpacity={0.85}
        >
          <View style={[styles.modeIcon, { backgroundColor: '#EEF2FF' }]}>
            <Text style={{ fontSize: 28 }}>📝</Text>
          </View>
          <View style={styles.modeInfo}>
            <Text style={styles.modeTitle}>診断モード</Text>
            <Text style={styles.modeDesc}>実力を試そう！N1〜N5</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.modeCard}
          onPress={() => navigation.navigate('Review')}
          activeOpacity={0.85}
        >
          <View style={[styles.modeIcon, { backgroundColor: '#F0FDF4' }]}>
            <Text style={{ fontSize: 28 }}>📚</Text>
          </View>
          <View style={styles.modeInfo}>
            <Text style={styles.modeTitle}>復習モード</Text>
            <Text style={styles.modeDesc}>弱点を克服しよう！</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* 最近の記録 */}
        {recent.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 8 }]}>直近の記録</Text>
            <View style={styles.listGroup}>
              {recent.map((s, i) => (
                <View key={s.id} style={[styles.listItem, i < recent.length - 1 && styles.listBorder]}>
                  <View style={[styles.listIcon, { backgroundColor: '#EEF2FF' }]}>
                    <Text style={{ fontSize: 16 }}>📊</Text>
                  </View>
                  <View style={styles.listInfo}>
                    <Text style={styles.listTitle}>{s.level} テスト</Text>
                    <Text style={styles.listSub}>{s.date} · {s.mode === 'battle' ? '対戦' : '個人'}</Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: s.score >= 80 ? '#DCFCE7' : s.score >= 60 ? '#FEF9C3' : '#FEE2E2' }]}>
                    <Text style={[styles.badgeText, { color: s.score >= 80 ? '#16A34A' : s.score >= 60 ? '#CA8A04' : '#DC2626' }]}>
                      {s.score}点
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 24 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  greeting: { fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  userName: { fontSize: 16, fontWeight: '700', color: 'white' },
  avatarCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  appName: { fontSize: 26, fontWeight: '800', color: 'white', letterSpacing: -0.5 },
  appSub: { fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginBottom: 10, marginTop: 4 },
  modeCard: {
    backgroundColor: 'white', borderRadius: 20, padding: 18,
    flexDirection: 'row', alignItems: 'center', gap: 14,
    marginBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  modeIcon: { width: 54, height: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  modeInfo: { flex: 1 },
  modeTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  modeDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 3 },
  arrow: { fontSize: 22, color: Colors.textMuted },
  listGroup: {
    backgroundColor: 'white', borderRadius: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
    overflow: 'hidden',
  },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  listBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  listIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  listInfo: { flex: 1 },
  listTitle: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  listSub: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { fontSize: 11, fontWeight: '700' },
});
