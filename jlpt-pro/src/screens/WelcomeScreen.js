import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={['#312E81', '#4F46E5', '#7C3AED']}
      style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom + 16 }]}
    >
      {/* ロゴエリア */}
      <View style={styles.logoArea}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoEmoji}>🎌</Text>
        </View>
        <Text style={styles.appName}>語彙マスター</Text>
        <Text style={styles.appSub}>日本語能力試験対策</Text>

        {/* 装飾バッジ */}
        <View style={styles.badgeRow}>
          {['N1', 'N2', 'N3', 'N4', 'N5'].map((lv) => (
            <View key={lv} style={styles.levelBadge}>
              <Text style={styles.levelBadgeTxt}>{lv}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.tagline}>
          {'語彙力を鍛えて\n合格を掴もう！'}
        </Text>
      </View>

      {/* 機能ハイライト */}
      <View style={styles.featureRow}>
        {[
          { icon: '📝', label: '診断テスト' },
          { icon: '📚', label: '復習機能' },
          { icon: '⚔️', label: '対戦モード' },
          { icon: '📊', label: 'スコア管理' },
        ].map((f) => (
          <View key={f.label} style={styles.featureItem}>
            <Text style={styles.featureIcon}>{f.icon}</Text>
            <Text style={styles.featureLabel}>{f.label}</Text>
          </View>
        ))}
      </View>

      {/* ボタンエリア */}
      <View style={styles.btnArea}>
        <TouchableOpacity
          style={styles.btnLogin}
          onPress={() => navigation.navigate('Login')}
          activeOpacity={0.9}
        >
          <Text style={styles.btnLoginText}>ログイン</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnRegister}
          onPress={() => navigation.navigate('Register')}
          activeOpacity={0.9}
        >
          <Text style={styles.btnRegisterText}>アカウントを作成する</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          登録することで利用規約とプライバシーポリシーに同意したことになります
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 28 },

  logoArea: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 20 },
  logoCircle: {
    width: 100, height: 100, borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 18,
  },
  logoEmoji: { fontSize: 52 },
  appName: { fontSize: 34, fontWeight: '900', color: 'white', letterSpacing: -1 },
  appSub: { fontSize: 14, color: 'rgba(255,255,255,0.65)', marginTop: 4, marginBottom: 20 },

  badgeRow: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  levelBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
  },
  levelBadgeTxt: { fontSize: 13, fontWeight: '800', color: 'white' },

  tagline: {
    fontSize: 22, fontWeight: '800', color: 'white',
    textAlign: 'center', lineHeight: 32, letterSpacing: -0.3,
  },

  featureRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20, padding: 16, marginVertical: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)',
  },
  featureItem: { alignItems: 'center', gap: 6 },
  featureIcon: { fontSize: 26 },
  featureLabel: { fontSize: 10, fontWeight: '600', color: 'rgba(255,255,255,0.8)' },

  btnArea: { gap: 12, paddingBottom: 8 },
  btnLogin: {
    backgroundColor: 'white',
    borderRadius: 16, height: 56,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 6,
  },
  btnLoginText: { fontSize: 17, fontWeight: '700', color: '#4F46E5' },
  btnRegister: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16, height: 56,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.35)',
  },
  btnRegisterText: { fontSize: 17, fontWeight: '700', color: 'white' },
  terms: {
    fontSize: 10, color: 'rgba(255,255,255,0.4)',
    textAlign: 'center', lineHeight: 16, marginTop: 4,
  },
});
