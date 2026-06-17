import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../utils/colors';

const OPTIONS = [
  { key: 'all',        label: '出題された全て',           icon: '📋', desc: 'すべての問題を復習' },
  { key: 'wrongAll',   label: '間違った問題すべて',        icon: '❌', desc: '間違えた問題をまとめて復習' },
  { key: 'wrongSingle',label: '間違った問題・単体を選ぶ',  icon: '🔍', desc: '間違いを1問ずつ選んで復習' },
  { key: 'slowAll',    label: '時間がかかった問題全て',    icon: '⏱', desc: '20秒以上かかった問題を復習' },
  { key: 'slowSingle', label: '時間のかかった問題・単体',  icon: '🔎', desc: '時間がかかった問題を1問ずつ選ぶ' },
];

export default function ReviewSelectScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { testRecord } = route.params || {};
  const [selected, setSelected] = useState('wrongAll');

  const allQ = testRecord?.allQuestions || [];
  const wrongQ = testRecord?.wrongAnswers || allQ.filter((q) => q.userAnswer !== q.answer);
  const slowQ = allQ.filter((q) => (q.timeSpent || 0) > 20);

  function getQuestions() {
    switch (selected) {
      case 'all': return allQ.length > 0 ? allQ : wrongQ;
      case 'wrongAll':
      case 'wrongSingle': return wrongQ;
      case 'slowAll':
      case 'slowSingle': return slowQ.length > 0 ? slowQ : wrongQ;
      default: return wrongQ;
    }
  }

  const questions = getQuestions();
  const count = questions.length;

  function startReview() {
    if (count === 0) return;
    navigation.navigate('Learning', { questions, index: 0 });
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>{testRecord?.level || 'N3'} テスト</Text>
            <Text style={styles.headerSub}>問題の範囲を選択</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, gap: 10 }} showsVerticalScrollIndicator={false}>
        {OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={[styles.chip, selected === opt.key && styles.chipActive]}
            onPress={() => setSelected(opt.key)}
            activeOpacity={0.85}
          >
            <Text style={styles.chipIcon}>{opt.icon}</Text>
            <View style={styles.chipInfo}>
              <Text style={[styles.chipLabel, selected === opt.key && styles.chipLabelActive]}>{opt.label}</Text>
              <Text style={[styles.chipDesc, selected === opt.key && styles.chipDescActive]}>{opt.desc}</Text>
            </View>
            <View style={[styles.radio, selected === opt.key && styles.radioActive]}>
              {selected === opt.key && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.countBox}>
          <Text style={styles.countText}>
            {count > 0 ? `${count}問が選択されました` : '該当する問題がありません'}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.startBtn, count === 0 && styles.startBtnDisabled]}
          onPress={startReview}
          disabled={count === 0}
          activeOpacity={0.9}
        >
          <Text style={styles.startBtnText}>復習スタート →</Text>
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
  chip: {
    backgroundColor: 'white', borderRadius: 16, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1.5, borderColor: Colors.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  chipActive: { borderColor: '#4F46E5', backgroundColor: '#EEF2FF' },
  chipIcon: { fontSize: 22 },
  chipInfo: { flex: 1 },
  chipLabel: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  chipLabelActive: { color: '#4F46E5' },
  chipDesc: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  chipDescActive: { color: '#6366F1' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: '#4F46E5' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#4F46E5' },
  countBox: { backgroundColor: '#EEF2FF', borderRadius: 12, padding: 12, alignItems: 'center' },
  countText: { fontSize: 13, fontWeight: '600', color: '#4F46E5' },
  startBtn: {
    backgroundColor: '#4F46E5', borderRadius: 16, height: 54,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 4,
  },
  startBtnDisabled: { backgroundColor: Colors.textMuted, shadowOpacity: 0 },
  startBtnText: { fontSize: 16, fontWeight: '700', color: 'white' },
});
