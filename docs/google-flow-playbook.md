# Google Flow 実務プレイブック（実地検証済み）

**最終検証日**: 2026-12-06（Google Flow ULTRA プラン / 日本環境で実地検証済み）
**元調査**: [YouTube 5本 全編精読レポート](research/google-flow-youtube-report.md) / [YouTube調査（リップシンク＆カメラワーク）](research/google-flow-lipsync-camerawork.md) / [X・公式調査レポート](research/google-flow-lipsync-camerawork-x.md)

このファイルは、本リポジトリで Google Flow を用いて画像・動画素材を制作する際、**毎回最初に読み込んで従う実務ルール**です。

---

## 1. 現行モデル一覧と使い分け（2026-12-06 確認）

> **注意**: `Omni 1.1 Flash` / `Veo 3.1 - Fast` / `Veo 3.1 - Quality` は **2026年12月7日に提供終了** 予定のため、新規制作では使用しないこと。

### 動画生成モデル（`フレーム` / `素材` 共通・`16:9` / `9:16`）

| モデル名 | コスト・尺（実画面） | 特徴 | 向いている用途 |
| --- | --- | --- | --- |
| **Omni 1.2 Flash** | `360p`: 6クレジット（6秒）<br>`720p`: 24クレジット（8秒）<br>延長（Extend）: 4クレジット（4秒） | ・顔・商品・文字の一貫性が高い<br>・ネイティブ音声・リップシンク精度が高い<br>・開始/終了**両フレーム指定**に対応<br>・SceneBuilder で**会話型部分編集**・**続きを生成**に対応 | ・**人物の喋り・リップシンク**<br>・**商品紹介（外観維持）**<br>・キャラシート参照の本番カット |
| **Veo 3.1 - Lite** | `720p`: **一律 5クレジット**（4/6/8秒） | ・Omni 1.2 Flash (720p) の約 1/5 の低コスト<br>・4秒/6秒など短い尺を選べる | ・**背景・抽象モーション**（光の波、リボン等）<br>・**短いインサートカット**<br>・プロンプトの当たり付け量産 |

### 画像生成モデル（すべて **0 クレジット**・出力数 `x1`〜`x4`・ウォーターマークなし）

| モデル名 | 特徴 | 向いている用途 |
| --- | --- | --- |
| **Nano Banana 2.1** | ・**思考レベル（低/中/高）**を指定可能<br>・極端な比率（`9:16`, `8:1` 等）でも破綻しにくい<br>・マルチ画像参照・文字入り・会話型部分修正に強い | ・**3パネル・キャラクターシート**<br>・動画の開始/終了フレーム（キービジュアル）<br>・テキスト入り素材全般 |
| **Nano Banana Pro** | ・スタジオ品質のライティング、肌・商品の質感表現が最高峰 | ・**美容系・商品の高級感を出したい静止画** |
| **Nano Banana 2 Lite** | ・1K 固定の超高速生成 | ・ラフ案・構図テストの量産 |

---

## 2. 制作前の必須設定（コスト・品質管理）

1. **生成前確認を「常時」にする**: `エージェントの設定` → **「生成前に確認」＝「常時」**（誤爆による大量消費を防ぐ）。
2. **学習オプトアウト（法人・クライアント案件時）**: ホーム画面（`https://flow.google.com/`）右上 `⋮` → **「Flow の改善に協力する」をオフ**。
3. **誤送信防止**: プロンプト入力欄で `Enter` を押すと即送信・生成されるため、改行や変換確定は必ず **`Shift + Enter`** を使う。検証時は出力数を `x1` に固定する。
4. **ルール固定（「メモリー」機能の活用）**: `エージェントの設定` → **「メモリー」** にブランドカラー・商品名表記・トンマナを登録し、全生成へ自動反映させる。

---

## 3. 実証済みコアワークフロー

### A. 0クレジットで固める「3パネル・キャラクターシート」手法
1. `Nano Banana 2.1`（思考レベル: 高、16:9、`x1`、**0クレジット**）で以下を指定して1枚の画像を作る：
   - **3パネル構成**: 左＝正面全身（**顔・頭は映さない**）、中央＝背面全身、右＝カメラ目線の顔アップ（モデルの顔コピー基準を1つに絞るため）。
   - **背景と照明**: **無地グレー背景 ＋ 完全フラット照明**（影や色被りが本編の別シーンに焼き付くのを防ぐ）。
2. 微修正が必要な場合（背景色変更や小物追加など）は、画像エディタ（`/edit/...`）下部「何を変更しますか？」で **0クレジットのまま会話型修正** を行う（履歴パネルに自動保存され、いつでも戻せる）。
3. **文字は Flow で生成しない（Remotion 分業）**: テロップ・キャッチコピー・ロゴは Flow で作らず、**Remotion でネイティブ描画して焼き込む**（誤字ゼロ・高精細）。Flow 側で文字を扱うのは「商品パッケージ自体に最初から印字されている文字」のみとし、崩れる場合は画像エディタで直さず上流の指示で大きな文字のみ指定して再生成する。

### B. Google Flow と Remotion の役割分担（必須ルール）
- **Google Flow の役割**: **「4〜8秒の映像素材クリップ生成」** と **「人物が喋るリップシンク動画（`Omni 1.2 Flash`）」** のみに徹する。
- **Remotion の役割**:
  - **文字・テロップ・ロゴ**: すべて Remotion 側で描画・合成する。
  - **カット割り・繋ぎ・長尺化**: Flow 側でのシームレス自動接続や「続きを生成」で無理に長尺を作らず、Flow から出した短い素材クリップから使える部分だけを切り出し、**Remotion でトリム・トランジション・結合**を行う。
  - **音声（アフレコ vs リップシンク）**: 画面外ナレーション（アフレコ）や BGM は **外部音声＋Remotion 合成一択**。人物に喋らせる場合のみ Flow（リップシンク）を使う。

### C. コスパ重視の2段階動画生成（テスト → 本番）
1. **当たり付け（プリビズ）**: `Omni 1.2 Flash` の **`360p`（6クレジット）** に3パネルキャラシートを「素材」として添付し、動き・表情・口元を確認する（激しい動きは避け、クローズアップ＋ゆっくりした動きに絞る）。
2. **本番出力**: OK が出たら **`720p`（24クレジット）** で本番生成する（360p からのダウンロードメニューには `270p GIF / 360p / 720p アップスケール済み` しか出ず、1080p/4K メニューは出ないため）。
3. **リカバリー・部分修正**:
   - 後半が崩れた場合は、崩れる手前の良い瞬間を **「フレームを保存」**（Video Editor ホバー時右上 / SceneBuilder 常時左上）で切り出して作り直す。
   - 小道具の間違い等は全編やり直さず、SceneBuilder 下部の「この動画の編集方法を説明してください…」欄で安価に部分差し替えする。

### D. 背景と人物を別最適モデルで作り Remotion で合成する手法
- **分離合成パターン**: 背景動画を `Veo 3.1 - Lite`（5クレジット）で生成し、人物動画を `Omni 1.2 Flash`（単色背景指定）で生成。FFmpeg 等で背景透過して Remotion で重ねれば、**人物の後ろにテロップ・図形を回り込ませる CM 演出**や、背景だけの差し替えが可能。
- **フレーム統合パターン**: 自然な実写空間に立たせたい場合は、`Nano Banana 2.1` で背景＋人物を1枚に合成（0クレジット）してから `Omni 1.2 Flash` の「フレーム」で動かす。

---

## 4. 日本語リップシンク・カメラワークのプロンプトの型（2026-12-06 調査反映）

詳細は [YouTube調査レポート](research/google-flow-lipsync-camerawork.md) および [X・公式調査レポート](research/google-flow-lipsync-camerawork-x.md) を参照。

### 日本語リップシンク（`Omni 1.2 Flash`）の型
- **尺別の発話量目安（推測含む目安）**: `6秒`＝15〜25文字程度（短文1〜2文）、`8秒`＝20〜35文字程度（1文をゆっくり区切る）。余白を残す。
- **プロンプト全体は英語、セリフのみ引用符（`「...」`）で日本語指定**（誤読しやすい漢字はひらがな推奨、句読点 `、` `。` で間を指定。声質・間は英語で `warm, clear, natural, unhurried, natural pauses, subtle breaths` と併記）。
- **画角・動き**: クローズアップ〜バストアップ、eye level、`locked or subtle camera`、頭の動き最小限、3パネルキャラシート（顔アップ1箇所）を「素材」参照。
- **テンプレート**:
  `In a single continuous shot, [被写体詳細]. Waist-up or medium close-up view at eye level, locked or subtle camera. Soft natural light. The person says: "[日本語セリフ]" The voice is [warm / clear / natural / unhurried]. Quiet room or environment sound only. No background music, no scene cuts, no on-screen text. Preserve exact facial features, lip movements synchronized to the dialogue.`
- **リカバリーと境界線**:
  - 口元ズレの微調整: `adjust lip movements to match the dialogue more accurately, keep everything else identical`（範囲は限定的）。
  - 映像・背景修正: 会話編集（1回1箇所＋`leave the rest unchanged`）。
  - 日本語イントネーション自体が不自然な場合: Remotion 側でアフレコに差し替える。

### テキスト指示によるカメラワーク・別アングルの型
- **先頭にカメラ指示＋ワンカット語彙＋速度制御**: `In a single continuous shot` / `One continuous shot, no cuts` を置き、`slow, subtle, steady` / `at a slow, steady speed` で速度を抑える。
- **主要フレーズ**:
  - 寄り: `slow steady push-in / dolly in toward the subject`（`starts medium, ends close-up`, `subject does not move`）
  - 引き: `slow steady pull-out / dolly out`
  - 横移動: `camera trucks left/right at walking speed` / `slow lateral pan`
  - 回り込み: `slow orbit around the subject` / `rotate the camera 180 degrees smoothly`（`keep subject centered`）
  - 俯瞰/煽り: `high angle looking down` / `low angle looking up`（角度を `10-15 degrees` 等で指定）
- **別アングル・要素差し替え（Ingredient 参照）**:
  - `Keep everything in the input video / reference identical: subject appearance, clothing, pose, lighting, background, expression. Change only the camera angle/movement to [over-the-shoulder / wide shot / macro close-up on product]. Slow, subtle, steady. Single continuous shot. Preserve all details.`
  - 肩越し補足: `from behind the shoulder, soft foreground blur on head and shoulder`
- **NG**: 複数方向の同時移動、後から `16:9` → `9:16` へ変換、古いチャットでの別被写体生成。

---

## 5. 現在の UI 仕様・制約と今後の未確認課題

- **手動の投げ縄・ボックス・ブラシツールは現在なし**: 画像エディタ左側は「切り抜き」のみ。部分修正はすべてテキスト指示で行う。
- **カメラワーク専用プリセットボタンは現在なし**: 回り込みやパン等は上記プロンプトの文章で指示する。
- **未確認課題**: `Omni 1.2 Flash` における「6秒／8秒ごとの厳密な日本語最大文字数上限」の定量データは未取得（実戦テストで記録を追加予定）。
- **日本のクレジット・権利ルール**:
  - 日本アカウントではクレジットの追加購入不可（月枠消費で翌月待ち）。
  - すべての動画に **SynthID 電子透かし** が入る。SNS 投稿時は AI 生成明示義務、実在人物・他社キャラ模倣禁止を遵守する。
