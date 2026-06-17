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

export default function RegisterScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!email.trim()) e.email = 'メールアドレスを入力してください';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = '正しいメールアドレスを入力してください';
    if (!password) e.password = 'パスワードを入力してください';
    else if (password.length < 6) e.password = 'パスワードは6文字以上で入力してください';
    if (!confirm) e.confirm = '確認用パスワードを入力してください';
    else if (password !== confirm) e.confirm = 'パスワードが一致しません';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleRegister() {
    if (!validate()) return;
    setLoading(true);
    try {
      await register(email.trim().toLowerCase(), password);
      // 自動でホームへ遷移
    } catch (err) {
      Alert.alert('登録失敗', err.message);
    } finally {
      setLoading(false);
    }
  }

  const Field = ({ label, icon, value, onChange, placeholder, secure, show, onToggle, errorKey }) => (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrap, errors[errorKey] && styles.inputError]}>
        <Text style={styles.inputIcon}>{icon}</Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(t) => { onChange(t); setErrors((e) => ({ ...e, [errorKey]: null })); }}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          secureTextEntry={secure && !show}
          keyboardType={errorKey === 'email' ? 'email-address' : 'default'}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {secure && (
          <TouchableOpacity onPress={onToggle} style={styles.eyeBtn}>
            <Text style={styles.eyeIcon}>{show ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        )}
      </View>
      {errors[errorKey] && <Text style={styles.errTxt}>{errors[errorKey]}</Text>}
    </View>
  );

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
        <Text style={styles.headerTitle}>アカウントを作成</Text>
        <Text style={styles.headerSub}>無料ではじめましょう</Text>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Field
          label="メールアドレス"
          icon="✉️"
          value={email}
          onChange={setEmail}
          placeholder="example@email.com"
          secure={false}
          errorKey="email"
        />
        <Field
          label="パスワード"
          icon="🔒"
          value={password}
          onChange={setPassword}
          placeholder="6文字以上で入力"
          secure
          show={showPw}
          onToggle={() => setShowPw((v) => !v)}
          errorKey="password"
        />
        <Field
          label="もう一度入力してください"
          icon="🔑"
          value={confirm}
          onChange={setConfirm}
          placeholder="パスワードを再入力"
          secure
          show={showCf}
          onToggle={() => setShowCf((v) => !v)}
          errorKey="confirm"
        />

        {/* パスワード強度ヒント */}
        {password.length > 0 && (
          <View style={styles.strengthWrap}>
            <View style={[
              styles.strengthBar,
              { backgroundColor: password.length >= 8 ? '#22C55E' : password.length >= 6 ? '#EAB308' : '#EF4444' }
            ]} />
            <Text style={styles.strengthTxt}>
              {password.length >= 8 ? '強い 💪' : password.length >= 6 ? '普通 😐' : '弱い ⚠️'}
            </Text>
          </View>
        )}

        {/* 作成ボタン */}
        <TouchableOpacity
          style={[styles.createBtn, loading && styles.createBtnDisabled]}
          onPress={handleRegister}
          disabled={loading}
          activeOpacity={0.9}
        >
          {loading
            ? <ActivityIndicator color="white" />
            : <Text style={styles.createBtnText}>🎌　アカウントを作成する</Text>
          }
        </TouchableOpacity>

        {/* ログインへ */}
        <View style={styles.loginRow}>
          <Text style={styles.loginHint}>すでにアカウントをお持ちですか？　</Text>
          <TouchableOpacity onPress={() => navigation.replace('Login')}>
            <Text style={styles.loginLink}>ログイン</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 24, paddingBottom: 28, alignItems: 'center' },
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
    alignItems: 'center', justifyContent: 'center', marginBottom: 12,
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

  strengthWrap: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  strengthBar: { flex: 1, height: 4, borderRadius: 2 },
  strengthTxt: { fontSize: 12, fontWeight: '600', color: Colors.textSecondary, width: 60 },

  createBtn: {
    backgroundColor: '#4F46E5',
    borderRadius: 16, height: 56,
    alignItems: 'center', justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#4F46E5', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4, shadowRadius: 10, elevation: 5,
  },
  createBtnDisabled: { opacity: 0.7 },
  createBtnText: { fontSize: 17, fontWeight: '700', color: 'white' },

  loginRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  loginHint: { fontSize: 13, color: Colors.textSecondary },
  loginLink: { fontSize: 13, fontWeight: '700', color: '#4F46E5' },
});
