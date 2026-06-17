import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  SCORES: 'JLPT_SCORES',
  SETTINGS: 'JLPT_SETTINGS',
  ACCOUNT: 'JLPT_ACCOUNT',
  SESSION: 'JLPT_SESSION',
  USERS: 'JLPT_USERS',
};

// ── スコア ──────────────────────────────────
export async function saveScore(record) {
  try {
    const existing = await getScores();
    const updated = [record, ...existing].slice(0, 50); // 最大50件保存
    await AsyncStorage.setItem(KEYS.SCORES, JSON.stringify(updated));
  } catch (e) {
    console.error('saveScore error:', e);
  }
}

export async function getScores() {
  try {
    const data = await AsyncStorage.getItem(KEYS.SCORES);
    return data ? JSON.parse(data) : getDefaultScores();
  } catch (e) {
    return getDefaultScores();
  }
}

function getDefaultScores() {
  const now = new Date();
  return [
    { id: '1', level: 'N3', mode: 'solo', score: 85, correct: 17, total: 20, time: 1110, date: formatDate(subDays(now, 1)), wrongCount: 3 },
    { id: '2', level: 'N4', mode: 'solo', score: 92, correct: 18, total: 20, time: 890,  date: formatDate(subDays(now, 3)), wrongCount: 2 },
    { id: '3', level: 'N2', mode: 'solo', score: 60, correct: 12, total: 20, time: 1500, date: formatDate(subDays(now, 5)), wrongCount: 8 },
    { id: '4', level: 'N3', mode: 'solo', score: 78, correct: 15, total: 20, time: 1320, date: formatDate(subDays(now, 8)), wrongCount: 5 },
    { id: '5', level: 'N5', mode: 'solo', score: 95, correct: 19, total: 20, time: 700,  date: formatDate(subDays(now, 12)), wrongCount: 1 },
    { id: '6', level: 'N4', mode: 'battle', score: 70, correct: 7, total: 10, time: 480, date: formatDate(subDays(now, 15)), wrongCount: 3 },
  ];
}

// ── 設定 ──────────────────────────────────
export async function getSettings() {
  try {
    const data = await AsyncStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : defaultSettings();
  } catch (e) {
    return defaultSettings();
  }
}

export async function saveSettings(settings) {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('saveSettings error:', e);
  }
}

function defaultSettings() {
  return {
    language: 'ja',
    notifications: {
      studyReminder: true,
      battleRequest: true,
      scoreUpdate: false,
      goalAchieved: true,
      newFeatures: false,
    },
  };
}

// ── アカウント ──────────────────────────────
export async function getAccount() {
  try {
    const data = await AsyncStorage.getItem(KEYS.ACCOUNT);
    return data ? JSON.parse(data) : defaultAccount();
  } catch (e) {
    return defaultAccount();
  }
}

export async function saveAccount(account) {
  try {
    await AsyncStorage.setItem(KEYS.ACCOUNT, JSON.stringify(account));
  } catch (e) {
    console.error('saveAccount error:', e);
  }
}

function defaultAccount() {
  return { name: '田中 太郎', email: 'tanaka@example.com', targetLevel: 'N2' };
}

// ── ユーティリティ ─────────────────────────
function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function subDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() - days);
  return d;
}

// ── セッション ─────────────────────────────
export async function getSession() {
  try {
    const data = await AsyncStorage.getItem(KEYS.SESSION);
    return data ? JSON.parse(data) : null;
  } catch (e) { return null; }
}

export async function saveSession(session) {
  try {
    await AsyncStorage.setItem(KEYS.SESSION, JSON.stringify(session));
  } catch (e) {}
}

export async function clearSession() {
  try {
    await AsyncStorage.removeItem(KEYS.SESSION);
  } catch (e) {}
}

// ── ユーザー登録 ───────────────────────────
export async function getUsers() {
  try {
    const data = await AsyncStorage.getItem(KEYS.USERS);
    return data ? JSON.parse(data) : {};
  } catch (e) { return {}; }
}

export async function registerUser(email, password) {
  const users = await getUsers();
  if (users[email]) throw new Error('このメールアドレスはすでに登録されています');
  users[email] = { password, createdAt: new Date().toISOString() };
  await AsyncStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

export async function loginUser(email, password) {
  const users = await getUsers();
  if (!users[email]) throw new Error('メールアドレスが見つかりません');
  if (users[email].password !== password) throw new Error('パスワードが正しくありません');
}

// ── ユーティリティ ─────────────────────────
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
