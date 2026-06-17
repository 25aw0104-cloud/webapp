import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getScores } from '../utils/storage';
import { Colors, LevelColors } from '../utils/colors';

export default function ReviewScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [scores, setScores] = useState([]);

  useFocusEffect(
    useCallback(() => { getScores().then(setScores); }, [])
  );

  const dotColor = (score) => score >= 80 ? '#22C55E' : score >= 60 ? '#EAB308' : '#EF4444';

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>復習モード</Text>
            <Text style={styles.headerSub}>復習するテストを選択</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, gap: 10 }} showsVerticalScrollIndicator={false}>
        {scores.length === 0 ? (
          <View style={styles.empty}>
            <Text style={{ fontSize: 40 }}>📭</Text>
            <Text style={styles.emptyText}>テストの記録がありません</Text>
            <Text style={styles.emptySub}>まず診断モードでテストを受けてみましょう</Text>
          </View>
        ) : (
          scores.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={styles.card}
              onPress={() => navigation.navigate('ReviewSelect', { testRecord: s })}
              activeOpacity={0.85}
            >
              <View style={[styles.dot, { backgroundColor: dotColor(s.score) }]} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{s.level} 語彙テスト</Text>
                <Text style={styles.cardSub}>{s.date} · {s.mode === 'battle' ? '対戦' : '個人'}</Text>
              </View>
              <View style={styles.cardRight}>
                <View style={[styles.badge, { backgroundColor: s.score >= 80 ? '#DCFCE7' : s.score >= 60 ? '#FEF9C3' : '#FEE2E2' }]}>
                  <Text style={[styles.badgeText, { color: s.score >= 80 ? '#16A34A' : s.score >= 60 ? '#CA8A04' : '#DC2626' }]}>
                    {s.score}点
                  </Text>
                </View>
                {(s.wrongCount || 0) > 0 && (
                  <Text style={styles.wrongCount}>{s.wrongCount}問✗</Text>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}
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
  card: {
    backgroundColor: 'white', borderRadius: 16, padding: 16,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  cardSub: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  cardRight: { alignItems: 'flex-end', gap: 4 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  wrongCount: { fontSize: 10, color: '#EF4444', fontWeight: '600' },
  empty: { alignItems: 'center', paddingTop: 80, gap: 10 },
  emptyText: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  emptySub: { fontSize: 13, color: Colors.textSecondary, textAlign: 'center' },
});
