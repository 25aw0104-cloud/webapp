import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getQuestions } from '../data/questions';
import { saveScore } from '../utils/storage';
import { Colors } from '../utils/colors';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const TIME_PER_Q = 30;

export default function GameScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { level = 'N3', mode = 'solo' } = route.params || {};

  const [questions] = useState(() => getQuestions(level, 10));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [results, setResults] = useState([]); // {correct, timeSpent, questionData, userAnswer}
  const timerRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const q = questions[current];
  const progress = (current) / questions.length;

  // タイマー
  useEffect(() => {
    setTimeLeft(TIME_PER_Q);
    setSelected(null);
    setAnswered(false);
  }, [current]);

  useEffect(() => {
    if (answered) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          handleAnswer(-1); // 時間切れ
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [answered, current]);

  const timeSpentRef = useRef(TIME_PER_Q);
  useEffect(() => { timeSpentRef.current = TIME_PER_Q - timeLeft; }, [timeLeft]);

  function handleAnswer(optionIndex) {
    if (answered) return;
    clearInterval(timerRef.current);
    setSelected(optionIndex);
    setAnswered(true);

    const correct = optionIndex === q.answer;
    const newResult = {
      correct,
      timeSpent: timeSpentRef.current,
      questionData: q,
      userAnswer: optionIndex,
    };
    const newResults = [...results, newResult];
    setResults(newResults);

    setTimeout(() => {
      if (current + 1 >= questions.length) {
        finishGame(newResults);
      } else {
        Animated.sequence([
          Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
          Animated.timing(fadeAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
        ]).start();
        setCurrent((c) => c + 1);
      }
    }, 1200);
  }

  async function finishGame(finalResults) {
    const correct = finalResults.filter((r) => r.correct).length;
    const score = Math.round((correct / questions.length) * 100);
    const wrongAnswers = finalResults
      .filter((r) => !r.correct)
      .map((r) => ({ ...r.questionData, userAnswer: r.userAnswer, timeSpent: r.timeSpent }));

    const record = {
      id: Date.now().toString(),
      level,
      mode,
      score,
      correct,
      total: questions.length,
      time: finalResults.reduce((s, r) => s + r.timeSpent, 0),
      date: new Date().toISOString().split('T')[0],
      wrongCount: wrongAnswers.length,
      wrongAnswers,
      allQuestions: finalResults.map((r) => ({ ...r.questionData, userAnswer: r.userAnswer, timeSpent: r.timeSpent })),
    };
    await saveScore(record);
    navigation.replace('End', { record });
  }

  const optionColor = (idx) => {
    if (!answered) return { bg: 'white', border: Colors.border, labelBg: '#F1F5F9', labelColor: Colors.textSecondary };
    if (idx === q.answer) return { bg: '#ECFDF5', border: '#10B981', labelBg: '#10B981', labelColor: 'white' };
    if (idx === selected && idx !== q.answer) return { bg: '#FEF2F2', border: '#EF4444', labelBg: '#EF4444', labelColor: 'white' };
    return { bg: 'white', border: Colors.border, labelBg: '#F1F5F9', labelColor: Colors.textSecondary };
  };

  const timerColor = timeLeft <= 10 ? '#EF4444' : timeLeft <= 20 ? '#F59E0B' : 'white';

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.topRow}>
          <Text style={styles.qCounter}>{current + 1} / {questions.length}問</Text>
          <View style={[styles.timerCircle, { borderColor: timerColor }]}>
            <Text style={[styles.timerText, { color: timerColor }]}>{timeLeft}</Text>
          </View>
          <Text style={styles.levelBadge}>{level}</Text>
        </View>
        <View style={styles.progressWrap}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* 問題 */}
          <View style={styles.qCard}>
            <Text style={styles.qNum}>問題 {current + 1}</Text>
            <Text style={styles.qText}>{q.question}</Text>
            <Text style={styles.qHint}>最も適切なものを選んでください</Text>
          </View>

          {/* 選択肢 */}
          {q.options.map((opt, idx) => {
            const c = optionColor(idx);
            return (
              <TouchableOpacity
                key={idx}
                style={[styles.option, { backgroundColor: c.bg, borderColor: c.border }]}
                onPress={() => handleAnswer(idx)}
                activeOpacity={0.8}
                disabled={answered}
              >
                <View style={[styles.optLabel, { backgroundColor: c.labelBg }]}>
                  <Text style={[styles.optLabelText, { color: c.labelColor }]}>{OPTION_LABELS[idx]}</Text>
                </View>
                <Text style={styles.optText}>{opt}</Text>
                {answered && idx === q.answer && <Text style={{ fontSize: 16 }}>✓</Text>}
                {answered && idx === selected && idx !== q.answer && <Text style={{ fontSize: 16 }}>✗</Text>}
              </TouchableOpacity>
            );
          })}

          {/* 解説 (答え選択後に表示) */}
          {answered && (
            <View style={styles.explainBox}>
              <Text style={styles.explainTitle}>💡 解説</Text>
              <Text style={styles.explainText}>{q.explanation}</Text>
            </View>
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 16 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  qCounter: { fontSize: 13, fontWeight: '600', color: 'rgba(255,255,255,0.8)' },
  timerCircle: {
    width: 44, height: 44, borderRadius: 22,
    borderWidth: 2.5, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  timerText: { fontSize: 15, fontWeight: '800' },
  levelBadge: { fontSize: 13, fontWeight: '700', color: 'rgba(255,255,255,0.8)' },
  progressWrap: { height: 5, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: 'white', borderRadius: 3 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32 },
  qCard: {
    backgroundColor: 'white', borderRadius: 20, padding: 22, marginBottom: 14,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3,
  },
  qNum: { fontSize: 11, fontWeight: '600', color: Colors.textMuted, marginBottom: 8 },
  qText: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, lineHeight: 26 },
  qHint: { fontSize: 11, color: Colors.textMuted, marginTop: 8 },
  option: {
    borderWidth: 1.5, borderRadius: 14, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  optLabel: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  optLabelText: { fontSize: 13, fontWeight: '700' },
  optText: { flex: 1, fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  explainBox: {
    backgroundColor: '#FFF7ED', borderWidth: 1.5, borderColor: '#FED7AA',
    borderRadius: 16, padding: 16, marginTop: 4,
  },
  explainTitle: { fontSize: 13, fontWeight: '700', color: '#C2410C', marginBottom: 6 },
  explainText: { fontSize: 13, color: '#78350F', lineHeight: 20 },
});
