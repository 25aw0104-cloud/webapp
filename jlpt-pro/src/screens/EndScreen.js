import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../utils/colors';
import { formatTime } from '../utils/storage';

export default function EndScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { record } = route.params || {};
  const { score = 0, correct = 0, total = 10, time = 0, level = 'N3', wrongAnswers = [] } = record || {};

  const emoji = score >= 90 ? '🏆' : score >= 70 ? '🎉' : score >= 50 ? '😊' : '💪';
  const comment = score >= 90 ? '素晴らしい！' : score >= 70 ? 'よくできました！' : score >= 50 ? 'もう少し！' : '頑張ろう！';

  function goHome() {
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#059669', '#10B981', '#34D399']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.comment}>{comment}</Text>
        <View style={styles.scoreWrap}>
          <Text style={styles.scoreNum}>{score}</Text>
          <Text style={styles.scoreSuf}>点</Text>
        </View>
        <Text style={styles.scoreSub}>{total}問中 {correct}問正解</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* 統計 */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{score}%</Text>
            <Text style={styles.statLbl}>正解率</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{formatTime(time)}</Text>
            <Text style={styles.statLbl}>所要時間</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { color: '#22C55E' }]}>+{correct * 5}</Text>
            <Text style={styles.statLbl}>XP獲得</Text>
          </View>
        </View>

        {/* 間違いの数 */}
        {wrongAnswers.length > 0 && (
          <View style={styles.wrongSummary}>
            <Text style={styles.wrongTitle}>❌ 間違えた問題：{wrongAnswers.length}問</Text>
            <Text style={styles.wrongSub}>復習モードで確認できます</Text>
          </View>
        )}

        <View style={styles.divider} />

        {/* ボタン */}
        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => navigation.replace('Start', { level })}
          activeOpacity={0.9}
        >
          <Text style={styles.btnPrimaryText}>🔄　もう一回</Text>
        </TouchableOpacity>

        {wrongAnswers.length > 0 && (
          <TouchableOpacity
            style={styles.btnOutline}
            onPress={() => navigation.navigate('ReviewSelect', { testRecord: record })}
            activeOpacity={0.9}
          >
            <Text style={styles.btnOutlineText}>📚　間違いを復習する</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.btnGhost} onPress={goHome} activeOpacity={0.9}>
          <Text style={styles.btnGhostText}>🏠　ホームへ戻る</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 28, alignItems: 'center' },
  emoji: { fontSize: 40, marginTop: 8, marginBottom: 6 },
  comment: { fontSize: 16, fontWeight: '700', color: 'white', marginBottom: 8 },
  scoreWrap: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  scoreNum: { fontSize: 64, fontWeight: '900', color: 'white', lineHeight: 72, letterSpacing: -2 },
  scoreSuf: { fontSize: 24, fontWeight: '700', color: 'white', paddingBottom: 10 },
  scoreSub: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statBox: {
    flex: 1, backgroundColor: 'white', borderRadius: 14, padding: 14, alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  statVal: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary },
  statLbl: { fontSize: 10, color: Colors.textSecondary, marginTop: 3 },
  wrongSummary: {
    backgroundColor: '#FEF2F2', borderRadius: 14, padding: 14, marginBottom: 14,
    borderWidth: 1, borderColor: '#FEE2E2',
  },
  wrongTitle: { fontSize: 13, fontWeight: '700', color: '#DC2626' },
  wrongSub: { fontSize: 11, color: '#EF4444', marginTop: 3 },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 8 },
  btnPrimary: {
    backgroundColor: '#4F46E5', borderRadius: 16, height: 54,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 4,
  },
  btnPrimaryText: { fontSize: 16, fontWeight: '700', color: 'white' },
  btnOutline: {
    backgroundColor: 'white', borderRadius: 16, height: 52,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    borderWidth: 1.5, borderColor: '#C7D2FE',
  },
  btnOutlineText: { fontSize: 15, fontWeight: '700', color: '#4F46E5' },
  btnGhost: {
    backgroundColor: 'white', borderRadius: 16, height: 52,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: Colors.border,
  },
  btnGhostText: { fontSize: 15, fontWeight: '600', color: Colors.textSecondary },
});
