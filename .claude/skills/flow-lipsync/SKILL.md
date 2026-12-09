---
name: flow-lipsync
description: Google Flow（Omni 1.2 Flash）で人物が日本語で喋るリップシンク動画（4〜8秒）を作る用途別スキル。flow-start の診断で「人物の喋り」が選ばれたときに、flow-base の共通チェック後に使用する。
---

# flow-lipsync — 日本語リップシンク制作（`Omni 1.2 Flash`）

人物がカメラに向かって（または掛け合いで）**日本語で喋る 6〜8 秒カット**を安定して作る手順です。
**前提**: 先に `flow-base` の制作前チェック（必要なら3パネル・キャラシート作成）を済ませておくこと。

元調査: `docs/research/google-flow-lipsync-camerawork.md` / `docs/research/google-flow-lipsync-camerawork-x.md`

---

## 1. セリフ設計（尺と文字数の目安）

> **実測ログ（2026-12-06 追記）**: `Omni 1.2 Flash`（6秒 / `360p` 生成）で **27文字（句読点込み30文字）** の日本語セリフ（`「こんにちは、きょうは、あたらしいどうがのテストをしています。」`）を実測したところ、開始前 1.15秒・終了後 0.40秒の余白を残して 5.97秒クリップ内に収まることを確認。8秒上限および30文字超の破綻境界は引き続き実戦テストで追記予定。

| クリップ尺 | 安全な発話量の目安 | コツ・確認済み実例 |
| --- | --- | --- |
| **6秒** | **15〜27文字程度**（句読点込み30文字まで実測OK） | 早口を避け、前後に余白を残す。実測: 27文字（句読点込み30文字）が前1.15秒・後0.40秒の余白付きで完走 |
| **8秒** | **20〜35文字程度**（1文をゆっくり区切る） | 検証実例: 2人掛け合い39文字（4発話）・連続29文字の同期成功例あり（厳密な上限は未実測） |

### セリフ整形チェック（自然な日本語イントネーションの6原則）
詳細根拠・OSS構成: `docs/research/japanese-intonation-oss-guide.md`

- [ ] **イントネーション最優先なら 10〜20文字（1息）に絞る**: 6秒に27〜30文字入っても後半が平板・早口になりやすいため、自然な抑揚重視のカットは 10〜20文字に抑える
- [ ] **「通常漢字 ＋ 難読語のみひらがな」を守る（全部ひらがな禁止）**: 全部ひらがなで繋げると単語境界と日本語ピッチアクセント辞書が崩れる。一般的な語は正しい漢字のままにし、誤読しやすい固有名詞・難読漢字だけひらがな／カタカナに開く
- [ ] **文節に「読点（、）＋半角スペース」を入れる**: 息継ぎとアクセント句の切れ目を明示する（例: `「絵の中の、 世界も、 声で生きてくるよ。」`）
- [ ] **引用符で囲む**: セリフは必ず `「...」` または `"..."` で囲み、地の文と分離する
- [ ] **標準語ピッチアクセントと外国語なまり禁止を明記**: `native Tokyo standard pitch accent (標準語)` と `no foreign accent, no robotic flat intonation, no strange hums` を必ず入れる
- [ ] **`[Visual]` と `[Audio / Dialogue]` をブロック分離する**: 映像の動きと発話指示を混ぜない
- [ ] **複数話者の場合**: 「誰が」「何をしながら」話すかを話者ごとに明記する（例: `Character A asks ... / Character B says while smiling, "..."`）

---

## 2. 安定条件チェックリスト

- [ ] **画角**: クローズアップ〜ミディアムクローズアップ（バストアップ）、目線の高さ（`eye level`）、正面〜やや斜め正面
- [ ] **カメラと動き**: `locked or subtle camera`。激しい首振り・横顔強調・高速アクションは避け、「軽く頷く」「穏やかな笑顔」程度に抑える
- [ ] **参照画像**: 人物固定が必要な場合は `flow-base` の 3パネル・キャラシートを「素材（Ingredient）」で添付
- [ ] **画面内文字なし・BGMなし＋`(no subtitles)` 強制ガード**: テロップや BGM は入れず声と口元だけに集中させ、プロンプト末尾に **`(no subtitles, no on-screen text)`** を必ず付与して焼き込み字幕ハルシネーションを防ぐ
- [ ] **セーフティ誤爆語彙の回避（2026-12-09 実機検証済み）**: 人物クローズアップの発話指示で `intimate` / `breathy whisper` / `chest resonance` を使うと Google Flow のポリシー誤爆で生成失敗する。静謐ラグジュアリー調は **`soft, composed, slow deliberate luxury commercial tone, brief natural pause before speaking`** のように商用安全語彙で記述する

---

## 3. コピペ用プロンプトテンプレート（日本語イントネーション最適化版）

プロンプト全体は **英語ベースで `[Visual]` と `[Audio / Dialogue]` を分離** し、**セリフ部分だけ通常漢字＋難読語ひらがな＋文節スペースの日本語** で書くのが最も安定します。

```text
[Visual]
In a single continuous shot, [被写体: 例 a young Japanese woman in a white shirt from the reference image] in [場所: 例 a bright minimal studio].
Medium close-up view at eye level, locked or subtle camera, soft natural light, minimal head movement, natural mouth articulation.

[Audio / Dialogue]
The speaker speaks fluent native Japanese with a natural Tokyo standard pitch accent (標準語), warm, clear, lively, and unhurried intonation with natural pauses and subtle breaths.
Dialogue: 「[10〜20文字・通常漢字ベース・難読語のみひらがな・文節に読点と半角スペース]」
Quiet studio ambience only.
No background music, no foreign accent, no English-influenced cadence, no robotic flat intonation, no strange hums, no scene cuts, no on-screen text.
Preserve exact facial features, realistic human voice audio strictly synchronized with accurate natural lip movements.
```

---

## 4. 生成 → 点検 → リカバリー・見切り基準（OSSハイブリッド切替含む）

1. `flow-base` の2段階生成に従い、まず **`Omni 1.2 Flash` / `360p`（6クレジット）** で試作する
2. 試作を確認し、問題があれば以下の表で対処を選ぶ：

| 起きた問題 | 対処（会話編集 vs 作り直し vs OSSハイブリッド切替） |
| --- | --- |
| **背景・服装・小物だけ直したい**（声・口元は OK） | 会話編集で **1箇所だけ** 指示＋`leave everything else—her face, expression, camera movement, and voice—completely unchanged.` |
| **声は良いが口元が少しズレる** | 会話編集で `adjust lip movements to match the dialogue more accurately, keep everything else identical`（※効果は限定的） |
| **日本語の抑揚・イントネーションが不自然** | ① セリフを **10〜20文字・通常漢字＋文節スペース** に直し、`Tokyo standard pitch accent`＋`no foreign accent` 付きで再生成する<br>② 商用案件等で違和感が残る場合は **Flow 単体で粘らず見切り、OSSハイブリッド（`AivisSpeech` または `Style-Bert-VITS2` でモーラ単位アクセント調整した音声を生成 → `LatentSync` または `MuseTalk` で口パク同期 → `flow-to-remotion` で統合）へ切り替える** |
| **口元・顔が大きく崩れた** | 会話編集せず条件を絞って再生成する |

3. `360p` で合格したら **`720p`（24クレジット）** で本番生成してダウンロードする

---

## 5. 次のステップ

ダウンロードしたクリップを持って **`flow-to-remotion`** へ進み、使える区間の切り出し・テロップ・BGMダッキング・60fps 書き出しを行う。
