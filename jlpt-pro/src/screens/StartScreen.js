import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LevelColors } from '../utils/colors';

export default function StartScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const level = route.params?.level || 'N3';

  return (
    <LinearGradient colors={['#4F46E5', '#7C3AED', '#A855F7']} style={[styles.container, { paddingTop: insets.top }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>

      <View style={styles.center}>
        {/* レベルバッジ */}
        <View style={[styles.levelBadge, { borderColor: LevelColors[level] }]}>
          <Text style={styles.levelText}>{level}</Text>
        </View>

        <Text style={styles.title}>{level} 語彙テスト</Text>
        <Text style={styles.subtitle}>実力を確かめましょう！</Text>

        {/* テスト情報 */}
        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Text style={styles.infoVal}>10</Text>
            <Text style={styles.infoLbl}>問題数</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoVal}>30</Text>
            <Text style={styles.infoLbl}>秒/問</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoVal}>{level}</Text>
            <Text style={styles.infoLbl}>レベル</Text>
          </View>
        </View>

        {/* ルール */}
        <View style={styles.ruleBox}>
          <Text style={styles.ruleTitle}>📋 ルール</Text>
          <Text style={styles.ruleText}>・1問につき30秒の制限時間{'\n'}・4択から1つを選んでください{'\n'}・間違えた問題は後で復習できます</Text>
        </View>

        {/* スタートボタン */}
        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate('Game', { level, mode: 'solo' })}
          activeOpacity={0.9}
        >
          <Text style={styles.startBtnText}>🚀　スタート！</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>キャンセル</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backBtn: { margin: 20, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 22, color: 'white', lineHeight: 26 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 40 },
  levelBadge: {
    width: 80, height: 80, borderRadius: 24, borderWidth: 3,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  levelText: { fontSize: 28, fontWeight: '900', color: 'white' },
  title: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 6 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 24 },
  infoRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  infoBox: { backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 14, padding: 14, alignItems: 'center', minWidth: 70 },
  infoVal: { fontSize: 20, fontWeight: '800', color: 'white' },
  infoLbl: { fontSize: 10, color: 'rgba(255,255,255,0.65)', marginTop: 2 },
  ruleBox: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 16, width: '100%', marginBottom: 24 },
  ruleTitle: { fontSize: 13, fontWeight: '700', color: 'white', marginBottom: 8 },
  ruleText: { fontSize: 12, color: 'rgba(255,255,255,0.8)', lineHeight: 20 },
  startBtn: {
    backgroundColor: 'white', borderRadius: 16, height: 54, width: '100%',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5,
  },
  startBtnText: { fontSize: 16, fontWeight: '700', color: '#4F46E5' },
  cancelBtn: { marginTop: 14, padding: 10 },
  cancelText: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
});
