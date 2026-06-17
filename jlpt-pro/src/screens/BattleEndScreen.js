import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../utils/colors';

export default function BattleEndScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { myScore = 0, aiScore = 0, opponent = { name: '田中さん' }, wrongAnswers = [] } = route.params || {};
  const win = myScore > aiScore;
  const draw = myScore === aiScore;

  const resultEmoji = win ? '🏆' : draw ? '🤝' : '😤';
  const resultText = win ? 'WIN！' : draw ? 'DRAW' : 'LOSE...';
  const resultComment = win ? 'おめでとう！' : draw ? '引き分けです！' : 'リベンジしよう！';

  function goHome() {
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#EF4444', '#DC2626', '#B91C1C']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.resultBadge}>
          <Text style={styles.resultEmoji}>{resultEmoji}</Text>
          <Text style={styles.resultText}>{resultText}</Text>
        </View>
        <Text style={styles.comment}>{resultComment}</Text>
        {win && <Text style={styles.opponentSub}>{opponent.name}に勝ちました！</Text>}

        {/* スコア比較 */}
        <View style={styles.scoreRow}>
          <View style={[styles.scoreCard, win && styles.scoreCardWin]}>
            <Text style={styles.scoreNum}>{myScore}</Text>
            <Text style={styles.scoreName}>あなた</Text>
          </View>
          <Text style={styles.vs}>VS</Text>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreNum}>{aiScore}</Text>
            <Text style={styles.scoreName}>{opponent.name}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.btnRed}
          onPress={() => navigation.replace('BattleStart')}
          activeOpacity={0.9}
        >
          <Text style={styles.btnRedText}>🔄　もう一回</Text>
        </TouchableOpacity>

        {wrongAnswers.length > 0 && (
          <TouchableOpacity
            style={styles.btnOutline}
            onPress={() => navigation.navigate('ReviewSelect', {
              testRecord: {
                wrongAnswers,
                allQuestions: wrongAnswers,
                level: 'N3',
                mode: 'battle',
              }
            })}
            activeOpacity={0.9}
          >
            <Text style={styles.btnOutlineText}>📖　間違った問題の解説</Text>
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
  resultBadge: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center', justifyContent: 'center',
    marginTop: 8, marginBottom: 10,
  },
  resultEmoji: { fontSize: 28 },
  resultText: { fontSize: 18, fontWeight: '900', color: 'white' },
  comment: { fontSize: 16, fontWeight: '700', color: 'white', marginBottom: 4 },
  opponentSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 16 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 16 },
  scoreCard: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: 16, alignItems: 'center', minWidth: 80 },
  scoreCardWin: { backgroundColor: 'rgba(255,255,255,0.25)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)' },
  scoreNum: { fontSize: 28, fontWeight: '900', color: 'white' },
  scoreName: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  vs: { fontSize: 18, fontWeight: '900', color: 'rgba(255,255,255,0.7)' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  divider: { height: 1, backgroundColor: Colors.border, marginBottom: 16 },
  btnRed: {
    backgroundColor: '#EF4444', borderRadius: 16, height: 54,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    shadowColor: '#EF4444', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 4,
  },
  btnRedText: { fontSize: 16, fontWeight: '700', color: 'white' },
  btnOutline: {
    backgroundColor: 'white', borderRadius: 16, height: 52,
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
    borderWidth: 1.5, borderColor: '#FECACA',
  },
  btnOutlineText: { fontSize: 15, fontWeight: '700', color: '#EF4444' },
  btnGhost: {
    backgroundColor: 'white', borderRadius: 16, height: 52,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: Colors.border,
  },
  btnGhostText: { fontSize: 15, fontWeight: '600', color: Colors.textSecondary },
});
