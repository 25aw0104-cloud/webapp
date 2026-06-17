import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const OPPONENTS = [
  { name: '田中さん', emoji: '👩', level: 'N3' },
  { name: '鈴木さん', emoji: '🧑', level: 'N2' },
  { name: '山田さん', emoji: '👨', level: 'N4' },
];

export default function BattleStartScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const opponent = OPPONENTS[Math.floor(Math.random() * OPPONENTS.length)];

  return (
    <LinearGradient colors={['#EF4444', '#DC2626', '#B91C1C']} style={[styles.container, { paddingTop: insets.top }]}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>

      <View style={styles.center}>
        <Text style={styles.modeLabel}>BATTLE MODE</Text>
        <Text style={styles.title}>⚔️ 対戦モード</Text>

        {/* VS 表示 */}
        <View style={styles.vsRow}>
          <View style={styles.playerCard}>
            <View style={styles.avatar}><Text style={{ fontSize: 28 }}>🧑</Text></View>
            <Text style={styles.playerName}>あなた</Text>
            <View style={styles.readyBadge}><Text style={styles.readyText}>準備完了</Text></View>
          </View>
          <Text style={styles.vs}>VS</Text>
          <View style={styles.playerCard}>
            <View style={styles.avatar}><Text style={{ fontSize: 28 }}>{opponent.emoji}</Text></View>
            <Text style={styles.playerName}>{opponent.name}</Text>
            <View style={styles.readyBadge}><Text style={styles.readyText}>準備完了</Text></View>
          </View>
        </View>

        {/* ルール */}
        <View style={styles.ruleBox}>
          <Text style={styles.ruleLbl}>ルール</Text>
          <Text style={styles.ruleText}>10問 · 早押し · 先着形式</Text>
        </View>

        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate('BattleGame', { opponent })}
          activeOpacity={0.9}
        >
          <Text style={styles.startBtnText}>⚡　バトル開始！</Text>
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
  modeLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: 2, marginBottom: 6 },
  title: { fontSize: 24, fontWeight: '800', color: 'white', marginBottom: 24 },
  vsRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 24, width: '100%' },
  playerCard: { flex: 1, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 16, padding: 16, alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  playerName: { fontSize: 13, fontWeight: '600', color: 'white' },
  readyBadge: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginTop: 6 },
  readyText: { fontSize: 10, color: 'rgba(255,255,255,0.8)' },
  vs: { fontSize: 22, fontWeight: '900', color: 'rgba(255,255,255,0.8)' },
  ruleBox: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 14, width: '100%', alignItems: 'center', marginBottom: 24 },
  ruleLbl: { fontSize: 10, color: 'rgba(255,255,255,0.6)', marginBottom: 4 },
  ruleText: { fontSize: 13, fontWeight: '600', color: 'white' },
  startBtn: {
    backgroundColor: 'white', borderRadius: 16, height: 54, width: '100%',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5,
  },
  startBtnText: { fontSize: 16, fontWeight: '700', color: '#EF4444' },
  cancelBtn: { marginTop: 14, padding: 10 },
  cancelText: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
});
