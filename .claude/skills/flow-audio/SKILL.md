---
name: flow-audio
description: BGM（Google Flow Music / Lyria 3.5 等）や外部音声・アフレコを調達し、Remotion の音ハメ解析 JSON まで整える任意スキル。BGMや別音声が不要・変更なしの場合はスキップ可能。BGM差し替えやアフレコ追加だけの途中修正でも単体で起動できる。
---

# flow-audio — BGM・音声調達と音ハメ準備（任意・スキップ可）

BGM の新規制作・差し替え、または画面外ナレーション／リップシンク差し替え用の外部音声を用意する工程です。
- **スキップ条件**: 既存 BGM をそのまま使う、無音で良い、または `flow-lipsync` の声だけで完結する場合は **このスキルを丸ごとスキップ** する。

---

## 1. 用途を選ぶ

### A. BGM を新規生成・差し替える（Google Flow Music / Lyria 3.5）
1. ジャンル・雰囲気・**歌なし（インスト）**・長さ（約1分等）を指定して複数候補を試作し、`My Songs` に保存する
2. 採用候補が決まったら、**ブラウザから手動でダウンロードする**
   - ※自動操作でのダウンロードが途中で止まる既知制約があるため、保存は手動で行う
3. ダウンロードした音源を `projects/<YYYY-MM>-<slug>/assets/` に配置する

### B. 外部音声・アフレコを用意する（日本語イントネーション特化 OSS TTS 推奨）
詳細比較・リップシンク連携: `docs/research/japanese-intonation-oss-guide.md`

- 以下の場合は Google Flow の音声を使わず、外部ツール／別収録の音声ファイルを `projects/<YYYY-MM>-<slug>/assets/` に配置する：
  - 画面外ナレーション（アフレコ）
  - `flow-lipsync` で日本語の抑揚・ピッチアクセントが不自然になった場合
- **推奨 OSS（自然な日本語イントネーション重視）**:
  - **AivisSpeech**（最優先）: Style-Bert-VITS2 系譜の高自然度 ＋ VOICEVOX 互換 UI で **モーラ単位のピッチアクセント手動修正** が可能
  - **Style-Bert-VITS2**: 日本語 BERT 文脈理解による自然な抑揚・感情スライダー
  - **VOICEVOX**: 軽量・高速・API 連携しやすい
- **口パク差し替えが必要な場合**: 上記で生成した `.wav` と Google Flow 動画を **`LatentSync`**（高画質・512×512）または **`MuseTalk`**（30fps+ 高速・MIT）へ通してから `flow-to-remotion` へ渡す

---

## 2. 音ハメ解析 JSON の生成・更新（BGM がある場合）

BGM を新規配置または差し替えたら、必ず解析スクリプトを回して `assets/audio_analysis.json` を最新化する：

```bash
pnpm analyze:audio projects/<slug>/assets/<bgm-file> --fps 60
```

※BGM を差し替えたときは、古い `audio_analysis.json` のままだとビート同期がズレるため、毎回このコマンドを再実行する。

---

## 3. 次のステップ

音源と `audio_analysis.json` が揃ったら **`flow-to-remotion`** へ進み、BGM ダッキング（人物の喋り区間で音量を下げる処理）と再書き出しを行う。
