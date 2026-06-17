import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../utils/colors';

export default function TestModeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#4F46E5', '#7C3AED']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>テストモード</Text>
            <Text style={styles.headerSub}>モードを選択してください</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.centerIcon}>
          <Text style={{ fontSize: 40 }}>🎯</Text>
          <Text style={styles.chooseText}>どのモードで挑戦しますか？</Text>
        </View>

        {/* 個人モード */}
        <TouchableOpacity
          style={styles.bigCard}
          onPress={() => navigation.navigate('LevelSelect')}
          activeOpacity={0.85}
        >
          <View style={[styles.bigIcon, { backgroundColor: '#EEF2FF' }]}>
            <Text style={{ fontSize: 36 }}>👤</Text>
          </View>
          <Text style={styles.bigTitle}>個人モード</Text>
          <Text style={styles.bigDesc}>一人で実力を試そう</Text>
          <View style={styles.bigBtn}>
            <Text style={styles.bigBtnText}>選択する →</Text>
          </View>
        </TouchableOpacity>

        {/* 対戦モード */}
        <TouchableOpacity
          style={[styles.bigCard, styles.bigCardRed]}
          onPress={() => navigation.navigate('BattleStart')}
          activeOpacity={0.85}
        >
          <View style={[styles.bigIcon, { backgroundColor: '#FEF2F2' }]}>
            <Text style={{ fontSize: 36 }}>⚔️</Text>
          </View>
          <Text style={styles.bigTitle}>対戦モード</Text>
          <Text style={styles.bigDesc}>友達とリアルタイム対戦</Text>
          <View style={[styles.bigBtn, styles.bigBtnRedFill]}>
            <Text style={[styles.bigBtnText, { color: 'white' }]}>選択する →</Text>
          </View>
        </TouchableOpacity>
      </View>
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
  content: { flex: 1, padding: 20, justifyContent: 'center', gap: 16 },
  centerIcon: { alignItems: 'center', marginBottom: 8 },
  chooseText: { fontSize: 13, color: Colors.textSecondary, marginTop: 8 },
  bigCard: {
    backgroundColor: 'white', borderRadius: 22, padding: 22, alignItems: 'center',
    borderWidth: 1.5, borderColor: '#E0DEFF',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3,
  },
  bigCardRed: { borderColor: '#FEE2E2' },
  bigIcon: { width: 72, height: 72, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  bigTitle: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  bigDesc: { fontSize: 13, color: Colors.textSecondary, marginBottom: 16 },
  bigBtn: {
    borderWidth: 1.5, borderColor: '#4F46E5', borderRadius: 12,
    paddingVertical: 10, paddingHorizontal: 32, backgroundColor: 'white',
  },
  bigBtnText: { fontSize: 14, fontWeight: '700', color: '#4F46E5' },
  bigBtnRedFill: { backgroundColor: '#EF4444', borderColor: '#EF4444' },
});
