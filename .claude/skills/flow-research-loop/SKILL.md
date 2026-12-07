---
name: flow-research-loop
description: AI動画生成の最新ノウハウを7カテゴリ（再現性/イラスト生成/キャラ維持/カメラワーク/カットワーク/イントネーション/それ以外）で定期リサーチし、実際に検証して効果が確認できた手法だけを .claude/skills/flow-*/SKILL.md にスキル化する継続改善ループ。
---

# flow-research-loop — 7カテゴリ定期リサーチ＆検証・スキル化ループ

AI 動画生成・モーショングラフィックス制作の最新実戦ノウハウを定期的に調査し、**「調べて終わり」にせず実際に検証して効果があったものだけをリポジトリのスキルへ昇格**させる運用手順です。

## 対象 7 カテゴリ（毎回バランスよく網羅）

1. **再現性（Reproducibility）**: シード固定、プロンプト構造化、決定論的パイプライン、再生成ブレ抑制、JSON/設計図駆動ワークフロー
2. **イラスト生成（Illustration Generation）**: `Nano Banana 2.1` / `Nano Banana Pro` 等の最新画像生成コツ、画風ロック、文字崩れ防止、AI臭排除プロンプト
3. **キャラ維持（Character Consistency）**: 3面図（3-panel sheet）、Ingredients / Start-Frame 固定、複数カット間の顔・服装・声・照明の一貫性維持
4. **カメラワーク（Camera Work）**: `Omni 1.2 Flash` / `Veo 3.1` でのテキスト駆動カメラワーク（ホイップパン・オービット・マクロ寄り・手持ち感）、不自然なワープ回避
5. **カットワーク（Cut Work & Pacing）**: 冒頭1.5〜2秒のフック設計、Jカット/Lカット、マッチカット、ワイプ・速度変化、ビート同期カッティング
6. **イントネーション（Japanese Intonation & Lip-Sync）**: 日本語ピッチアクセント制御（`[Visual]`/`[Audio / Dialogue]` 分離、短文・分かち書き・ひらがな併用）、実リップシンク精度向上、OSS TTS（AivisSpeech / Style-Bert-VITS2 / VOICEVOX）連携
7. **それ以外（Other High-Impact）**: Google Flow の新機能・新モデル変更、Remotion 60fps 演出技、SE/BGM ダッキング、著作権安全設計、品質自動検査手法

---

## 実行プロトコル（4段階）

### Phase 1: サブエージェントによる一次情報リサーチ
- `research` サブエージェントを起動し、上記 7 カテゴリの最新（直近数ヶ月〜2026年時点）の実戦ノウハウを調査する。
- **採用基準**:
  - 抽象的なポエムや宣伝記事は除外する。
  - **出典URL・公開日・具体的なプロンプト例または技術手順** がある情報のみ採用する。
  - 既存スキル（`.claude/skills/flow-*/SKILL.md`）に既に書いてある内容の重複は除外し、差分・新規発見のみ抽出する。

### Phase 2: リサーチ台帳への記録
- 抽出した知見を `docs/research/auto-video-ai-digest.md` の先頭（最新日付セクション）に追記する。
- 各エントリには必ず以下のステータスを付ける：
  - `CANDIDATE`（未検証）
  - `VERIFIED_EFFECTIVE`（検証済み・効果あり → Phase 4 でスキル化）
  - `REJECTED`（検証済み・効果薄／非対応／再現せず → 理由を残してスキル化しない）

### Phase 3: 実機検証（テスト）
- `CANDIDATE` の中から最もインパクトが大きい 1〜2 件を選んで実際に試す。
  - **0クレジット検証を優先**: Remotion 演出・音声処理・プロンプト構造・`Nano Banana 2.1` 画像生成などはクレジット消費ゼロで即検証する。
  - **動画生成が必要な検証**: 必ず Google Flow の **`Omni 1.2 Flash`（`360p` = 6クレジット）** または **`Veo 3.1 - Lite`（5クレジット）** の最小コストで比較検証（Before/After）を行う。
  - **検証エビデンス**: 比較結果（フレーム差分・音声確認・主観/客観の改善点）を `docs/research/auto-video-ai-digest.md` に記録する。

### Phase 4: 効果確認済みの知見をスキル化
- `VERIFIED_EFFECTIVE` になった手法のみ、該当スキルへ**短く・実戦的に**反映する：
  - 再現性 / キャラ維持 / モデル仕様 → `.claude/skills/flow-base/SKILL.md`
  - イラスト生成 / MG / Remotion演出 → `.claude/skills/flow-motiongraphic/SKILL.md`
  - カメラワーク → `.claude/skills/flow-camerawork/SKILL.md`
  - カットワーク / 構成 → `.claude/skills/flow-plan/SKILL.md` または `.claude/skills/flow-to-remotion/SKILL.md`
  - イントネーション / リップシンク → `.claude/skills/flow-lipsync/SKILL.md` または `.claude/skills/flow-audio/SKILL.md`
  - 品質検査・AI臭排除 → `.claude/skills/flow-judge/SKILL.md`
- 反映後、変更ファイルをコミット＆プッシュし、`docs/agents/handover.md` に要点を1行追記する。

---

## ガードレール
- 未検証の噂・海外バズ投稿をそのままスキルに書き込まない（必ず `CANDIDATE` → 検証 → `VERIFIED_EFFECTIVE` の順を踏む）。
- 定期実行でクレジットを浪費しない（1回の定期ループでのテスト消費上限は原則 12クレジット以内。それ以上必要なら `CANDIDATE` に留めてユーザーへ提案する）。
- 著作権侵害につながるキャラ模倣・無断利用テクニックは採用しない。
