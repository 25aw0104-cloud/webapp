import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../utils/colors';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function LearningScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { questions = [], index: startIndex = 0 } = route.params || {};
  const [current, setCurrent] = useState(startIndex);

  if (!questions || questions.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background }}>
        <Text style={{ fontSize: 40 }}>✅</Text>
        <Text style={{ fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginTop: 12 }}>復習する問題がありません</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20, padding: 10 }}>
          <Text style={{ color: '#4F46E5', fontWeight: '600' }}>戻る</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const q = questions[current];
  const total = questions.length;
  const progress = (current + 1) / total;

  function next() {
    if (current + 1 < total) {
      setCurrent((c) => c + 1);
    } else {
      navigation.goBack();
    }
  }

  const optStyle = (idx) => {
    const isCorrect = idx === q.answer;
    const isUser = idx === q.userAnswer;
    if (isCorrect) return { bg: '#ECFDF5', border: '#10B981', labelBg: '#10B981', labelColor: 'white' };
    if (isUser && !isCorrect) return { bg: '#FEF2F2', border: '#EF4444', labelBg: '#EF4444', labelColor: 'white' };
    return { bg: 'white', border: Colors.border, labelBg: '#F1F5F9', labelColor: Colors.textSecondary };
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>復習学習</Text>
            <Text style={styles.headerSub}>間違えた問題 {current + 1} / {total}</Text>
          </View>
        </View>
        <View style={styles.progressWrap}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* 問題カード */}
        <View style={styles.qCard}>
          <View style={styles.qBadge}>
            <Text style={styles.qBadgeText}>間違えた問題</Text>
          </View>
          <Text style={styles.qText}>{q.question}</Text>
        </View>

        {/* 選択肢 */}
        {(q.options || []).map((opt, idx) => {
          const c = optStyle(idx);
          return (
            <View key={idx} style={[styles.option, { backgroundColor: c.bg, borderColor: c.border }]}>
              <View style={[styles.optLbl, { backgroundColor: c.labelBg }]}>
                <Text style={[styles.optLblTxt, { color: c.labelColor }]}>{OPTION_LABELS[idx]}</Text>
              </View>
              <View style={styles.optRight}>
                <Text style={styles.optTxt}>{opt}</Text>
                {idx === q.answer && <Text style={styles.correctMark}>✓ 正解</Text>}
                {idx === q.userAnswer && idx !== q.answer && <Text style={styles.wrongMark}>✗ あなたの答え</Text>}
              </View>
            </View>
          );
        })}

        {/* 解説 */}
        <View style={styles.explainBox}>
          <Text style={styles.explainTitle}>💡 解説</Text>
          <Text style={styles.explainText}>{q.explanation || '解説はありません。'}</Text>
        </View>

        {/* ナビゲーション */}
        <TouchableOpacity style={styles.nextBtn} onPress={next} activeOpacity={0.9}>
          <Text style={styles.nextBtnText}>
            {current + 1 < total ? '次の問題へ →' : '✅　復習を終わる'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 16 },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 22, color: 'white', lineHeight: 26 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: 'white' },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  progressWrap: { height: 5, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: 'white', borderRadius: 3 },
  scroll: { flex: 1 },
  qCard: {
    backgroundColor: 'white', borderRadius: 20, padding: 22, marginBottom: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3,
  },
  qBadge: { backgroundColor: '#FEF2F2', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 10 },
  qBadgeText: { fontSize: 11, fontWeight: '700', color: '#DC2626' },
  qText: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, lineHeight: 24 },
  option: { borderWidth: 1.5, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 10 },
  optLbl: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  optLblTxt: { fontSize: 13, fontWeight: '700' },
  optRight: { flex: 1 },
  optTxt: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  correctMark: { fontSize: 11, color: '#10B981', fontWeight: '700', marginTop: 3 },
  wrongMark: { fontSize: 11, color: '#EF4444', fontWeight: '700', marginTop: 3 },
  explainBox: {
    backgroundColor: '#FFF7ED', borderWidth: 1.5, borderColor: '#FED7AA',
    borderRadius: 16, padding: 16, marginBottom: 16,
  },
  explainTitle: { fontSize: 13, fontWeight: '700', color: '#C2410C', marginBottom: 6 },
  explainText: { fontSize: 13, color: '#78350F', lineHeight: 21 },
  nextBtn: {
    backgroundColor: '#4F46E5', borderRadius: 16, height: 54,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 4,
  },
  nextBtnText: { fontSize: 16, fontWeight: '700', color: 'white' },
});
