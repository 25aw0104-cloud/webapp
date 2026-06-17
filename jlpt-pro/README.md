# 語彙マスター - JLPT Pro

## 起動方法

```bash
cd ~/Desktop/jlpt-pro
npx expo start
```

起動後、ターミナルに QR コードが表示されます：
- 📱 **iPhone**: App Store から「Expo Go」をインストールしてカメラで QR を読み込む
- 🤖 **Android**: Play Store から「Expo Go」をインストールしてアプリ内で QR を読み込む
- 🌐 **ブラウザ**: `w` キーを押すと Web ブラウザで確認できます

## 画面一覧

| 画面 | 説明 |
|------|------|
| ホーム | 診断モード・復習モードの選択 |
| テストモード | 個人 or 対戦の選択 |
| レベル選択 | N1〜N5から選択 |
| ゲーム | 30秒タイマー付き4択クイズ |
| 終了 | スコア・復習ボタン |
| 対戦スタート | AIと対戦開始 |
| 対戦ゲーム | リアルタイムスコア表示 |
| 対戦終了 | WIN/LOSE表示 |
| 復習 | 過去テストの一覧 |
| 問題選択 | 間違い・時間のかかった問題を選択 |
| 学習 | 解説付きで復習 |
| スコア | SVGグラフでスコア推移確認 |
| 設定 | アカウント・言語・通知 |

## 技術スタック
- Expo SDK 51
- React Native
- React Navigation (Stack + Bottom Tabs)
- AsyncStorage (ローカル保存)
- react-native-svg (グラフ描画)
- expo-linear-gradient (グラデーション)
