import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getQuestions } from '../data/questions';
import { Colors } from '../utils/colors';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const TIME_PER_Q = 20;
// AI opponent correct rate
const AI_CORRECT_RATE = 0.6;

export default function BattleGameScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { opponent = { name: '田中さん', emoji: '👩' } } = route.params || {};

  const [questions] = useState(() => getQuestions('N3', 10));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [myScore, setMyScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [results, setResults] = useState([]);
  const timerRef = useRef(null);

  const q = questions[current];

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
          handleAnswer(-1);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [answered, current]);

  function handleAnswer(optIdx) {
    if (answered) return;
    clearInterval(timerRef.current);
    setSelected(optIdx);
    setAnswered(true);

    const correct = optIdx === q.answer;
    const aiCorrect = Math.random() < AI_CORRECT_RATE;

    if (correct) setMyScore((s) => s + 1);
    if (aiCorrect) setAiScore((s) => s + 1);

    const newResults = [...results, {
      correct, questionData: q, userAnswer: optIdx,
      timeSpent: TIME_PER_Q - timeLeft,
    }];
    setResults(newResults);

    setTimeout(() => {
      if (current + 1 >= questions.length) {
        navigation.replace('BattleEnd', {
          myScore: myScore + (correct ? 1 : 0),
          aiScore: aiScore + (aiCorrect ? 1 : 0),
          opponent,
          wrongAnswers: newResults.filter((r) => !r.correct).map((r) => ({
            ...r.questionData, userAnswer: r.userAnswer,
          })),
        });
      } else {
        setCurrent((c) => c + 1);
      }
    }, 1000);
  }

  const optionStyle = (idx) => {
    if (!answered) return { bg: 'white', border: Colors.border, labelBg: '#F1F5F9', labelColor: Colors.textSecondary };
    if (idx === q.answer) return { bg: '#ECFDF5', border: '#10B981', labelBg: '#10B981', labelColor: 'white' };
    if (idx === selected && idx !== q.answer) return { bg: '#FEF2F2', border: '#EF4444', labelBg: '#EF4444', labelColor: 'white' };
    return { bg: 'white', border: Colors.border, labelBg: '#F1F5F9', labelColor: Colors.textSecondary };
  };

  const timerColor = timeLeft <= 5 ? '#FBBF24' : 'white';

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#EF4444', '#DC2626']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        {/* スコア行 */}
        <View style={styles.scoreRow}>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreNum}>{myScore}</Text>
            <Text style={styles.scoreName}>あなた</Text>
          </View>
          <View style={[styles.timerCircle, { borderColor: timerColor }]}>
            <Text style={[styles.timerTxt, { color: timerColor }]}>{timeLeft}</Text>
          </View>
          <View style={styles.scoreBox}>
            <Text style={styles.scoreNum}>{aiScore}</Text>
            <Text style={styles.scoreName}>{opponent.name}</Text>
          </View>
        </View>
        <View style={styles.progressWrap}>
          <View style={[styles.progressFill, { width: `${(current / questions.length) * 100}%` }]} />
        </View>
        <Text style={styles.qCount}>{current + 1} / {questions.length}問</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View style={styles.qCard}>
          <Text style={styles.qNum}>問題 {current + 1}</Text>
          <Text style={styles.qText}>{q.question}</Text>
        </View>

        {q.options.map((opt, idx) => {
          const c = optionStyle(idx);
          return (
            <TouchableOpacity
              key={idx}
              style={[styles.option, { backgroundColor: c.bg, borderColor: c.border }]}
              onPress={() => handleAnswer(idx)}
              disabled={answered}
              activeOpacity={0.8}
            >
              <View style={[styles.optLbl, { backgroundColor: c.labelBg }]}>
                <Text style={[styles.optLblTxt, { color: c.labelColor }]}>{OPTION_LABELS[idx]}</Text>
              </View>
              <Text style={styles.optTxt}>{opt}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 14 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  scoreBox: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: 10, alignItems: 'center', minWidth: 60 },
  scoreNum: { fontSize: 22, fontWeight: '900', color: 'white' },
  scoreName: { fontSize: 9, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  timerCircle: { width: 44, height: 44, borderRadius: 22, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.15)' },
  timerTxt: { fontSize: 15, fontWeight: '800' },
  progressWrap: { height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: 'white', borderRadius: 2 },
  qCount: { fontSize: 10, color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginTop: 6 },
  scroll: { flex: 1 },
  qCard: { backgroundColor: 'white', borderRadius: 20, padding: 22, marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3 },
  qNum: { fontSize: 11, fontWeight: '600', color: Colors.textMuted, marginBottom: 8 },
  qText: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, lineHeight: 24 },
  option: { borderWidth: 1.5, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  optLbl: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  optLblTxt: { fontSize: 13, fontWeight: '700' },
  optTxt: { flex: 1, fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
});
