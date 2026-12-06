# Google Flow（Omni 1.2 Flash）日本語リップシンク＆カメラワーク調査レポート

**調査日**: 2026-12-06
**調査対象**: 2026年7月以降（主に2026年11月〜12月公開）の YouTube 解説・検証動画および Google DeepMind 公式プロンプトガイド
**前提役割分担**: Google Flow（4〜8秒素材・日本語リップシンク）× Remotion（テロップ・カット繋ぎ・アフレコ/BGM）

---

## 1. テーマA：日本語リップシンク実践レシピ（`Omni 1.2 Flash`）

### 1-1. 尺別（6秒 / 8秒）の文字数・発話速度ルール表

> **【未確認事項の明記】**
> 2026年7月以降の調査対象 YouTube 動画内において、「6秒で最大何文字」「8秒で最大何文字」という**定量的な上限値の検証データは確認できませんでした**（推測で上限を断定することは避けます）。以下に、対象動画内で**実際に生成・成功が確認されたセリフ実例と文字数**を記録します。

| クリップ尺 | 動画内で確認された成功実例（原文） | 文字数・構成 | 検証結果（動画内の評価） | 出典 |
| --- | --- | --- | --- | --- |
| **約8秒**（2人掛け合い） | 「いらっしゃいませ / いつものココアでいいっしょ？ / うん、お願い / 外ね、すごく寒いの」 | 合計 **39文字**（4発話・2話者） | 口の動き・話者分離は同期したが、英語に比べ**日本語イントネーションがやや不自然**になる箇所あり | `ERVnK_DKoOk` (2026-12-04) |
| **長尺テスト枠**（連続シーン） | 「もう大丈夫だよ。私が守ってあげるからね。」「さあ、一緒に帰ろう。」 | 合計 **29文字**（2フレーズ） | 映像・口の動きの自然さは向上している | `w1qjdBW8q-4` (2026-11) |
| **複数キャラ会話**（参考：英語） | "What should we eat next?" / "Let me think." / "I'll go take a look first." | 3話者・短文3フレーズ | 3キャラそれぞれの声質分離と口パク同期に成功 | `MdLSXt78gA0` (2026-11-08) |

### 1-2. 記述ルール・プロンプトテンプレート（成功例 / 失敗しやすいNG例）

#### 確認された記述ルール
1. **セリフは必ず引用符で囲む**（`「...」` または `"..."`）：AI に発話内容と地の文（動作描写）を明確に区別させる（出典: `MdLSXt78gA0`）。
2. **プロンプト全体は英語、セリフのみ日本語（または読み間違い防止のひらがな）が安定**:
   - 「Gemini Omni は英語プロンプトの方が映像・カメラ制御の追従性が高い」と報告されている（出典: `MdLSXt78gA0`）。
   - セリフ内の漢字の読み間違いを防ぐため、誤読されやすい漢字はひらがな表記にする。
3. **複数話者がいる場合は「誰が」「何をしながら」話すかを明記**:
   - 例: `Character A asks ... / Character B says while snacking, "..."` のように、話者と動作と引用符付きセリフをセットで書く（出典: `MdLSXt78gA0`）。

#### そのまま使えるプロンプトテンプレート（英語ベース＋日本語セリフ指定）

```text
One continuous shot, medium close-up of [被写体: 例 a young Japanese woman in a white shirt from the reference image], looking directly into the camera with a gentle smile in [場所: 例 a bright minimal studio].
Soft natural studio lighting, realistic skin texture, minimal head movement.
She speaks calmly in natural Japanese: 「[セリフ: 例 こんにちは、めいです]」.
Clear lip-sync, clean studio voice audio, no background music.
```
*(日本語訳：参照画像の白いシャツの日本人女性をミディアムクローズアップでワンカット撮影。明るいシンプルなスタジオでカメラ目線、自然な笑顔、頭の動きは最小限。落ち着いた自然な日本語で「[セリフ]」と話す。明瞭なリップシンク、クリアな声、BGMなし。)*

#### 成功例と失敗しやすいNG例の対比

| 項目 | 失敗しやすい NG 例 | 改善後の成功パターン | 根拠・出典 |
| --- | --- | --- | --- |
| **セリフの境界** | `女性がこんにちはと言う`（引用符なし） | `She speaks in Japanese: 「こんにちは」`（引用符で明示） | `MdLSXt78gA0` |
| **画面内の日本語文字** | セリフと同時に看板やテロップの日本語文字も描画させる | 画面内文字は出さず（Remotion で後乗せ）、人物と発話だけに集中させる | `ERVnK_DKoOk`, `MdLSXt78gA0` |
| **接触や誤解を招く表現** | 2人の抱擁や動作を物理的に細かく描写しすぎてセーフティブロックされる | 物理描写ではなく関係性を書く（例：`Two best friends, one quick friendly hug`） | `FeJ4gSsGFoE` |

### 1-3. 画角・参照画像・制約条件チェックリスト

- [ ] **画角**: **クローズアップ〜ミディアムクローズアップ（バストアップ）** にする（肌の毛穴・口元の動きのディテールが最も安定する / 出典: `MdLSXt78gA0`）。
- [ ] **動きの抑制**: 激しい動き・速いアクションは破綻しやすいため、喋るカットは「軽く頷く」「笑顔でカメラを見る」程度の静かな動きに絞る（出典: `ERVnK_DKoOk`, `MdLSXt78gA0`）。
- [ ] **参照画像**: 無地グレー背景・**首から上を消した正面全身＋背面全身＋正面顔アップ1箇所のみ**の「3パネル・キャラシート」を「素材」として渡す（顔が2つあると AI が迷うのを防ぐ / 出典: `ERVnK_DKoOk`）。
- [ ] **リカバリー境界線**:
  - 映像や背景・服装を直したい場合（口パク・声は維持）→ Flow の会話編集で **1回に1箇所のみ指示＋`leave the rest unchanged`** で修正可能。
  - **日本語イントネーション自体が不自然な場合** → 会話編集で声調だけをピンポイントで直す安定手順は確認されていない。クライアント案件等で違和感がある場合は、Remotion 側で別収録・別音声ツールによるアフレコに差し替える（出典: `ERVnK_DKoOk`）。

---

## 2. テーマB：テキスト指示によるカメラワーク・別アングル生成レシピ

### 2-1. 公式プロンプト構造と基本カメラワーク対応表

Google DeepMind の公式プロンプトガイドおよび検証動画（`hpKvt6iQMXk`, `FeJ4gSsGFoE`, `MdLSXt78gA0`）で推奨されているプロンプトの5〜7要素構成：
> **① カメラ（ショット・動き）→ ② スタイル → ③ 照明 → ④ 場所 → ⑤ アクション（被写体と動き） → ⑥ 音**
> ※ **カメラ指示を必ずプロンプトの先頭に書く**のが安定の鉄則。

| 動作名 | 英語フレーズ（コピペ用） | 日本語訳 | 安定させるコツ・制約 | 出典 |
| --- | --- | --- | --- | --- |
| **ワンカット維持（必須接頭辞）** | `One continuous shot, single unbroken tracking shot, no camera cuts.` | カットなしのワンカット連続撮影 | 意図しないジャンプカットを防ぐため先頭に必ず入れる | `hpKvt6iQMXk` (DeepMind公式引用) |
| **ゆっくり寄り（Push-in）** | `Medium close-up, one continuous shot, slow push in toward [対象].` | ミディアムクローズアップから対象へゆっくり寄る | `slow` / `gentle` で急激なズーム暴走を抑える | `hpKvt6iQMXk` |
| **180度回り込み（Orbit）** | `Animate [対象: her eyes and hair], rotate the camera 180 degrees smoothly around the subject, keep face consistent.` | 対象を動かしつつカメラを180度滑らかに回り込ませる | 参照画像を必ず「素材」で渡すことで背後〜横顔も顔崩れを防ぐ | `FeJ4gSsGFoE` |
| **FPV ドローン通過（2画像間）** | `Continuous FPV drone flight starting from [Photo A], smoothly flying forward into [Photo B], single unbroken take.` | 写真Aから写真Bへ滑らかに飛び抜けるFPVワンカット | 後半（最後1秒等）に不要物が湧く場合があるため、Remotion で手前トリム前提にする | `MdLSXt78gA0` |
| **背景・雰囲気のゆっくり引き** | `One continuous shot, slow pull-back revealing the surroundings, steady camera movement.` | 周囲を見せるゆっくりした引き、安定したカメラ移動 | 激しいスピード指示は避ける | DeepMind公式ガイド / 検索要約 |

#### 失敗しやすい NG 例（カメラワーク・編集共通）
- **NG1：生成後に横（16:9）から縦（9:16）へ会話編集で変える** → 2回連続で失敗報告あり。**最初から `9:16` で生成する**（出典: `FeJ4gSsGFoE`）。
- **NG2：1回の編集で複数の変更を同時に頼む** → 「1回につき1つの変更」＋末尾に **`leave the rest unchanged`（他はそのまま）** を付ける（出典: `FeJ4gSsGFoE`, `ERVnK_DKoOk`）。
- **NG3：古いチャットのまま別テーマを生成する** → 前回の人物画像がコンテキストに残りセーフティフィルター誤爆の原因になる。別カット・別被写体は**新規チャット**で始める（出典: `FeJ4gSsGFoE`）。

### 2-2. 既存素材（Ingredient）からの別アングル・被写体展開テンプレート

既存クリップや画像を「素材（`+`）」として参照させた状態で、動きを保ったまま要素や画角を変える際の「3要素分離構文」（出典: `ERVnK_DKoOk`）：

```text
[1. 何を変えるか]: Replace [変更対象: 例 the woman] with [新しい見た目詳細: 例 a cute fluffy husky plush wearing a beige apron].
[2. 何を変えないか]: Keep the exact same walking motion, hand-waving timing, camera movement, and background unchanged.
[3. 維持する参照]: Maintain consistent lighting and framing from the reference clip.
```

#### 会話型部分修正（背景・小道具・季節変更）テンプレート
```text
[1つの変更点: 例 Change the coffee cup in her hand to a bouquet of sunflowers / Shift the background to a warm cherry blossom spring park]. Leave everything else—her face, expression, clothing, camera movement, and voice—completely unchanged.
```
*(出典: `ERVnK_DKoOk`, `FeJ4gSsGFoE`, `MdLSXt78gA0`)*

### 2-3. `Omni 1.2 Flash` vs `Veo 3.1 - Lite` のカメラワーク適性比較

| 比較項目 | `Omni 1.2 Flash` | `Veo 3.1 - Lite` |
| --- | --- | --- |
| **クレジット（実画面）** | `360p`: 6クレジット（6秒） / `720p`: 24クレジット（8秒）<br>※API・長尺では11秒目以降が倍額になる点に注意 | `720p`: **一律 5クレジット**（4/6/8秒） |
| **複雑なカメラワーク**<br>*(180°回り込み、FPV飛行、ロングテイク)* | **◎ 得意**: 空間の一貫性とジオメトリ維持が強く、ジャンプカットが起きにくい | **△ 不向き**: 4〜8秒の短尺向けで、激しい回り込みでは被写体ドリフトやスケール崩れが起きやすい |
| **シンプルな背景・緩やかな動き**<br>*(静的背景、軽いパン/ティルト、抽象素材)* | ○ 高品質だがコストが約5倍かかる | **◎ 最適**: コスパ抜群（5クレジット）。Remotion の背景動画素材や短いインサートカットに最適 |
| **動きのスピード特性** | 激しいアクション（格闘・スポーツ）は穏やか・スローになりやすい | 単純な動きや短いループ演出向き |

---

## 3. 未確認事項・根拠の分類一覧

| 知見・項目 | 根拠の分類 | 出典・URL |
| --- | --- | --- |
| 3パネルキャラシート（顔なし全身＋背面＋顔アップ1箇所）＋無地グレー | **検証動画**（＋当方実地テスト済み） | `ERVnK_DKoOk` (https://www.youtube.com/watch?v=ERVnK_DKoOk) |
| 日本語セリフ発声時のイントネーション課題と英語比較 | **検証動画**（実音声デモ比較あり） | `ERVnK_DKoOk` (https://www.youtube.com/watch?v=ERVnK_DKoOk) |
| 日本語文字崩れ（テロップ後乗せ推奨）、複数話者の声分離、引用符セリフ指定、英語プロンプト優位性 | **検証動画** | `MdLSXt78gA0` (https://www.youtube.com/watch?v=MdLSXt78gA0) |
| プロンプト5要素構成、`one continuous shot` / `oner` 指定、1回1変更原則 | **一次情報引用（DeepMind公式ガイド）＋検証動画** | `hpKvt6iQMXk` (https://www.youtube.com/watch?v=hpKvt6iQMXk), `FeJ4gSsGFoE` (https://www.youtube.com/watch?v=FeJ4gSsGFoE) |
| `rotate the camera 180 degrees`、1回1変更＋`leave the rest unchanged`、9:16後変更NG、セーフティ回避 | **検証動画** | `FeJ4gSsGFoE` (https://www.youtube.com/watch?v=FeJ4gSsGFoE) |
| `Omni 1.2 Flash` 360p→720pアップスケール上限（1080pは720p生成時のみ） | **検証動画**（＋当方実地テスト済み） | `ERVnK_DKoOk`, `w1qjdBW8q-4` (https://www.youtube.com/watch?v=w1qjdBW8q-4) |
| `Omni 1.2 Flash` vs `Veo 3.1 - Lite` カメラワーク適性比較 | **解説記事・Web検索要約**（実動画の直接比較字幕はレート制限で未取得） | Web検索結果（`veo3ai.io`, `blog.google` 等参照） |
| **6秒/8秒の厳密な日本語最大文字数上限** | **未確認**（対象動画内で定量実験なし） | — |
