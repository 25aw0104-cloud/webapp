import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  ScrollView, ActivityIndicator, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { Colors } from '../utils/colors';

export default function LoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!email.trim()) e.email = 'メールアドレスを入力してください';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = '正しいメールアドレスを入力してください';
    if (!password) e.password = 'パスワードを入力してください';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleLogin() {
    if (!validate()) return;
    setLoading(true);
    try {
      await login(email.trim().toLowerCase(), password);
      // AuthContext が user を更新 → AppNavigator が自動でホームへ
    } catch (err) {
      Alert.alert('ログイン失敗', err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <LinearGradient
        colors={['#312E81', '#4F46E5']}
        style={[styles.header, { paddingTop: insets.top + 12 }]}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <View style={styles.logoSmall}>
          <Text style={{ fontSize: 28 }}>🎌</Text>
        </View>
        <Text style={styles.headerTitle}>おかえりなさい！</Text>
        <Text style={styles.headerSub}>アカウントにログインする</Text>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* メールアドレス */}
        <Text style={styles.label}>メールアドレス</Text>
        <View style={[styles.inputWrap, errors.email && styles.inputError]}>
          <Text style={styles.inputIcon}>✉️</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={(t) => { setEmail(t); setErrors((e) => ({ ...e, email: null })); }}
            placeholder="example@email.com"
            placeholderTextColor={Colors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
        {errors.email && <Text style={styles.errTxt}>{errors.email}</Text>}

        {/* パスワード */}
        <Text style={[styles.label, { marginTop: 16 }]}>パスワード</Text>
        <View style={[styles.inputWrap, errors.password && styles.inputError]}>
          <Text style={styles.inputIcon}>🔒</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={(t) => { setPassword(t); setErrors((e) => ({ ...e, password: null })); }}
            placeholder="パスワードを入力"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!showPw}
          />
          <TouchableOpacity onPress={() => setShowPw((v) => !v)} style={styles.eyeBtn}>
            <Text style={styles.eyeIcon}>{showPw ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.errTxt}>{errors.password}</Text>}

        {/* ログインボタン */}
        <TouchableOpacity
          style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.9}
        >
          {loading
            ? <ActivityIndicator color="white" />
            : <Text style={styles.loginBtnText}>ログイン</Text>
          }
        </TouchableOpacity>

        {/* 区切り線 */}
        <View style={styles.dividerRow}>
          <View style={styles.divLine} />
          <Text style={styles.divTxt}>または</Text>
          <View style={styles.divLine} />
        </View>

        {/* 新規登録へ */}
        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => navigation.replace('Register')}
          activeOpacity={0.85}
        >
          <Text style={styles.registerBtnText}>アカウントを作成する</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 24, paddingBottom: 32, alignItems: 'center' },
  backBtn: {
    position: 'absolute', left: 20, top: 0, marginTop: 16,
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { fontSize: 22, color: 'white', lineHeight: 26 },
  logoSmall: {
    width: 60, height: 60, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12,
  },
  headerTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 4 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.65)' },

  scroll: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { padding: 24 },

  label: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 8 },
  inputWrap: {
    backgroundColor: 'white',
    borderRadius: 14, height: 54,
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: Colors.border,
    paddingHorizontal: 14, gap: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 4, elevation: 1,
  },
  inputError: { borderColor: '#EF4444', backgroundColor: '#FEF2F2' },
  inputIcon: { fontSize: 18 },
  input: { flex: 1, fontSize: 15, color: Colors.textPrimary },
  eyeBtn: { padding: 4 },
  eyeIcon: { fontSize: 18 },
  errTxt: { fontSize: 12, color: '#EF4444', marginTop: 5, marginLeft: 4 },

  loginBtn: {
    backgroundColor: '#4F46E5',
    borderRadius: 16, height: 56,
    alignItems: 'center', justifyContent: 'center',
    marginTop: 28,
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 10, elevation: 5,
  },
  loginBtnDisabled: { opacity: 0.7 },
  loginBtnText: { fontSize: 17, fontWeight: '700', color: 'white' },

  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 },
  divLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  divTxt: { fontSize: 13, color: Colors.textMuted, fontWeight: '500' },

  registerBtn: {
    backgroundColor: 'white',
    borderRadius: 16, height: 54,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: '#C7D2FE',
  },
  registerBtnText: { fontSize: 16, fontWeight: '700', color: '#4F46E5' },
});
