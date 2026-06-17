import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import Svg, { Polyline, Circle, Line, Text as SvgText } from 'react-native-svg';
import { getScores } from '../utils/storage';
import { Colors, LevelColors } from '../utils/colors';

const W = Dimensions.get('window').width - 64; // chart width

export default function ScoreScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [scores, setScores] = useState([]);

  useFocusEffect(
    useCallback(() => { getScores().then(setScores); }, [])
  );

  const avg = scores.length ? Math.round(scores.reduce((s, r) => s + r.score, 0) / scores.length) : 0;
  const best = scores.length ? Math.max(...scores.map((s) => s.score)) : 0;
  const total = scores.length;

  // チャートデータ (最新10件を逆順)
  const chartData = [...scores].reverse().slice(-10);
  const chartH = 120;
  const chartPadH = 12;
  const chartPadV = 16;
  const maxScore = 100;
  const minScore = 0;

  const points = chartData.map((s, i) => {
    const x = chartPadH + (i / Math.max(chartData.length - 1, 1)) * (W - chartPadH * 2);
    const y = chartPadV + ((maxScore - s.score) / maxScore) * (chartH - chartPadV * 2);
    return { x, y, score: s.score };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  // レベル別集計
  const levelStats = {};
  scores.forEach((s) => {
    if (!levelStats[s.level]) levelStats[s.level] = { total: 0, sum: 0 };
    levelStats[s.level].total++;
    levelStats[s.level].sum += s.score;
  });

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1E1B4B', '#312E81']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.headerTitle}>スコア履歴</Text>
        <Text style={styles.headerSub}>学習の成果を確認しよう</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{avg}</Text>
            <Text style={styles.statLbl}>平均点</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { color: '#A5F3FC' }]}>{best}</Text>
            <Text style={styles.statLbl}>最高点</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{total}</Text>
            <Text style={styles.statLbl}>総テスト数</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* スコアグラフ */}
        <View style={styles.chartBox}>
          <Text style={styles.chartTitle}>📈 スコア推移（直近{chartData.length}回）</Text>
          {chartData.length > 1 ? (
            <Svg width={W} height={chartH + 8}>
              {/* Grid lines */}
              {[25, 50, 75, 100].map((val) => {
                const y = chartPadV + ((maxScore - val) / maxScore) * (chartH - chartPadV * 2);
                return (
                  <React.Fragment key={val}>
                    <Line x1={chartPadH} y1={y} x2={W - chartPadH} y2={y} stroke="#F1F5F9" strokeWidth={1} />
                    <SvgText x={0} y={y + 4} fontSize={8} fill={Colors.textMuted}>{val}</SvgText>
                  </React.Fragment>
                );
              })}
              {/* Line */}
              <Polyline
                points={polylinePoints}
                fill="none"
                stroke="#4F46E5"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Points */}
              {points.map((p, i) => (
                <Circle key={i} cx={p.x} cy={p.y} r={4} fill="#4F46E5" />
              ))}
              {/* Last point label */}
              {points.length > 0 && (
                <SvgText x={points[points.length - 1].x - 8} y={points[points.length - 1].y - 8} fontSize={9} fill="#4F46E5" fontWeight="700">
                  {points[points.length - 1].score}
                </SvgText>
              )}
            </Svg>
          ) : (
            <View style={{ height: 80, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 13, color: Colors.textMuted }}>データが不足しています</Text>
            </View>
          )}
        </View>

        {/* レベル別 */}
        {Object.keys(levelStats).length > 0 && (
          <>
            <Text style={styles.sectionTitle}>レベル別成績</Text>
            <View style={styles.listGroup}>
              {Object.entries(levelStats)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([level, stat], i, arr) => (
                  <View key={level} style={[styles.listItem, i < arr.length - 1 && styles.listBorder]}>
                    <View style={[styles.lvBadge, { backgroundColor: LevelColors[level] }]}>
                      <Text style={styles.lvBadgeTxt}>{level}</Text>
                    </View>
                    <View style={styles.listInfo}>
                      <Text style={styles.listTitle}>{level}</Text>
                      <Text style={styles.listSub}>{stat.total}回受験</Text>
                    </View>
                    <Text style={[styles.listScore, { color: LevelColors[level] }]}>
                      {Math.round(stat.sum / stat.total)}点
                    </Text>
                  </View>
                ))}
            </View>
          </>
        )}

        {/* 最近のテスト */}
        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>最近のテスト</Text>
        {scores.slice(0, 5).map((s, i) => (
          <View key={s.id} style={styles.recentCard}>
            <View style={[styles.lvBadgeSmall, { backgroundColor: LevelColors[s.level] || '#94A3B8' }]}>
              <Text style={styles.lvBadgeTxtSmall}>{s.level}</Text>
            </View>
            <View style={styles.recentInfo}>
              <Text style={styles.recentTitle}>{s.level} テスト · {s.mode === 'battle' ? '対戦' : '個人'}</Text>
              <Text style={styles.recentSub}>{s.date}</Text>
            </View>
            <Text style={[styles.recentScore, { color: s.score >= 80 ? '#22C55E' : s.score >= 60 ? '#EAB308' : '#EF4444' }]}>
              {s.score}点
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 24, paddingBottom: 24 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: 'white', marginBottom: 4 },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.65)', marginBottom: 16 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: { flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 12, alignItems: 'center' },
  statVal: { fontSize: 20, fontWeight: '800', color: 'white' },
  statLbl: { fontSize: 10, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  scroll: { flex: 1 },
  chartBox: {
    backgroundColor: 'white', borderRadius: 20, padding: 16, marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  chartTitle: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginBottom: 10 },
  listGroup: {
    backgroundColor: 'white', borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  listItem: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  listBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  lvBadge: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  lvBadgeTxt: { fontSize: 12, fontWeight: '800', color: 'white' },
  listInfo: { flex: 1 },
  listTitle: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary },
  listSub: { fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  listScore: { fontSize: 16, fontWeight: '800' },
  recentCard: {
    backgroundColor: 'white', borderRadius: 14, padding: 12, marginBottom: 8,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  lvBadgeSmall: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  lvBadgeTxtSmall: { fontSize: 11, fontWeight: '800', color: 'white' },
  recentInfo: { flex: 1 },
  recentTitle: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  recentSub: { fontSize: 11, color: Colors.textMuted, marginTop: 1 },
  recentScore: { fontSize: 16, fontWeight: '800' },
});
