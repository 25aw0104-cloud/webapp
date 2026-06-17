import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, LevelColors } from '../utils/colors';

const LEVELS = [
  { key: 'N5', label: '初級', desc: '基礎的な語彙・文法', stars: 1 },
  { key: 'N4', label: '初中級', desc: '日常的な語彙・文法', stars: 2 },
  { key: 'N3', label: '中級', desc: '幅広い場面の語彙', stars: 3, popular: true },
  { key: 'N2', label: '上級', desc: '専門的な語彙・文法', stars: 4 },
  { key: 'N1', label: '最上級', desc: '高度な語彙・文法', stars: 5 },
];

export default function LevelSelectScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>レベルを選択</Text>
            <Text style={styles.headerSub}>挑戦するレベルは？</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, gap: 10 }} showsVerticalScrollIndicator={false}>
        {LEVELS.map((lv) => (
          <TouchableOpacity
            key={lv.key}
            style={[styles.card, lv.popular && styles.cardPopular]}
            onPress={() => navigation.navigate('Start', { level: lv.key })}
            activeOpacity={0.85}
          >
            <View style={[styles.badge, { backgroundColor: LevelColors[lv.key] }]}>
              <Text style={styles.badgeText}>{lv.key}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.levelName}>{lv.label} · {lv.key}</Text>
              <Text style={styles.levelDesc}>{lv.desc}</Text>
              <Text style={styles.stars}>{'★'.repeat(lv.stars)}{'☆'.repeat(5 - lv.stars)}</Text>
            </View>
            {lv.popular
              ? <View style={styles.popularBadge}><Text style={styles.popularText}>人気</Text></View>
              : <Text style={styles.arrow}>›</Text>
            }
          </TouchableOpacity>
        ))}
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
    backgroundColor: 'white', borderRadius: 18, padding: 16,
    flexDirection: 'row', alignItems: 'center', gap: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  cardPopular: { borderWidth: 2, borderColor: '#4F46E5' },
  badge: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  badgeText: { fontSize: 14, fontWeight: '800', color: 'white' },
  info: { flex: 1 },
  levelName: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  levelDesc: { fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  stars: { fontSize: 12, color: '#F59E0B', marginTop: 3 },
  arrow: { fontSize: 20, color: Colors.textMuted },
  popularBadge: { backgroundColor: '#EEF2FF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  popularText: { fontSize: 11, fontWeight: '700', color: '#4F46E5' },
});
