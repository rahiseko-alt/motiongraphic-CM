---
name: flow-to-remotion
description: Google Flow 素材・モーショングラフィックス・BGM/音声を統合し、トリム・カット繋ぎ・テロップ・音ハメ・60fpsスマホ最適化書き出しを行う共通出口スキル。全体仕上げにも、1カット差し替え・BGM差し替え・テロップ修正だけのピンポイント再書き出しにも直接使える。
---

# flow-to-remotion — 仕上げ・統合・部分再書き出し（Remotion）

各工程で作った素材（Flow クリップ、`flow-motiongraphic` シーン、`flow-audio` 音源）を **60fps 本番動画** へ仕上げる共通出口です。
**途中修正（テロップだけ・1シーン差し替え・BGM差し替え）のときは、他の工程を飛ばしてこのスキルに直接入って構いません。**

元ルール: `docs/studio-workflow.md` / `docs/google-flow-playbook.md`

---

## 1. 作品フォルダの確認（1作品1フォルダ）

- パス: `projects/<YYYY-MM>-<slug>/`
- 構成: `assets/`（動画・音声・`audio_analysis.json`・SVG）、`scenes/`（シーン別コンポーネント）、`Composition.tsx`、`project.json`、`exports/`（`.mp4`・**Git 管理外**）

---

## 2. 切り出し・繋ぎ・レイヤー合成（生成後の「AI臭さ」消去手順）

詳細チェックリスト: `docs/research/anti-ai-slop-guide.md`

- **修正の優先順位**: 映像を何度も作り直す前に **①音の間 → ②テロップ（誤字→改行→表示時間）→ ③図解・映像** の順で違和感を潰す
- **使える区間だけトリム**: 動き出し・終わり際の破綻や細部モーフィング（指・輪郭・背景の歪み）が始まる直前で切り、動きが安定した **中間 2〜3秒（1カット 1〜3秒目安）** だけを採用する
- **質感・光の統一（自動カラーマッチング・検証済み）**: 別生成クリップ間で色温度・露出差がある場合は、Remotion 投入前に FFmpeg `midequalizer`（`ffmpeg -i drift.mp4 -i anchor.mp4 -filter_complex "[0:v][1:v]midequalizer=planes=15" -c:v libx264 -crf 18 matched.mp4`）で基準カットへ自動合わせ込みし（LAB色差50%低減実証済み）、彩度・ハイライト過多な素材には微細グレインで統一する
- **接地・動作の音響**: 一度ミュートで映像の動き（滑り・浮遊がないか）を確認した上で、接地や動作の瞬間に小さな環境音・SEを手動配置する
- **カット繋ぎ・長尺化は Remotion 側で行う**: シーン単位で配置し、トランジション・結合を行う
- **分離合成（必要な場合）**: 背景動画（`Veo 3.1 - Lite`）→ モーショングラフィックス・テロップ → 背景透過した人物動画（`Omni 1.2 Flash`）の順に重ねる

---

## 3. テロップ・文字・ロゴの描画

- 文字・テロップ・ロゴは **すべて Remotion 側でネイティブ描画** する（Flow で作らない）
- **YouTube風グラデーションテロップは必ず SVG `<text>` + `<linearGradient>` + `React.useId()` で描画** する（CSS `WebkitBackgroundClip: 'text'` は Chromium 描画時にベタ塗りバー化するバグがあるため禁止）。明朝エディトリアル系は外枠ストローク `0` にして細線を保つ。
- 4:2:0 圧縮での滲みを防ぐため、**1px の原色細字や極端な縮小表示を避け**、ストローク幅は `fontSize` に比例させ（外枠 `16%`・内枠 `7%` 目安）、行単位スタガーと浮動小数点 `clipPath` で 60fps 滑らかに動かす
- **オーバーラップ遷移の鉄則**: ワイプ／アイリス時は前後 `<Sequence>` を `14〜18f` 重ね、**前シーン内部の最終 `<Sequence>` も同じオーバーラップ尺まで延長**して単色フラッシュを防ぐ。BPM カットは `beatInterval = (60 * fps) / BPM` の拍倍数（126 BPM なら 2拍=57f / 3拍=86f）に厳密量子化する
- アニメーションは必ず `useCurrentFrame()` と `spring()` / `interpolate()` で駆動する

---

## 4. 音声合成・BGMダッキング（音声がある場合）

- 画面外ナレーション・BGM・リップシンク差し替え音声は Remotion 側で合成する（音声不要ならスキップ）。全音声・動画音声は **48kHz CBR** に統一し、透過不要クリップは `<OffthreadVideo transparent={false} toneMapped={false} />` を明示する
- **J-Cut（音声先行）と発話末尾フェード**: ナレーション切替は映像より `8〜12f` 先行させ、オーバーラップする実リップシンク動画の末尾は `10f` フェードアウトさせて次カットへの音被りを防ぐ
- 人物の喋り区間（`flow-lipsync`）では **`interpolate()` による宣言的 BGM ダッキング**（遷移 `0.20〜0.24` → 発話中 `0.075〜0.095`）を映像カットフレームと厳密同期して入れる
- **最終マスター音量ロック（2パス `loudnorm`・検証済み）**: 書き出し後の MP4 は `-c:v copy`（映像無劣化）のまま FFmpeg 2パス `loudnorm=I=-14:TP=-1.0:LRA=11:linear=true`（48kHz / AAC 320k）を通し、YouTube/Reels/Shorts 標準の **`-14.0 LUFS` / `-1.0 dBTP`** へ正確に揃える
- BGM を差し替えた場合は `flow-audio` の `pnpm analyze:audio` で `audio_analysis.json` を更新済みか確認する

---

## 5. 60fps 書き出し（全体 or 変更シーンのみ）

- 標準フォーマット: **`1920×1080`（横）または `1080×1920`（縦） / `60fps`**、`forSeamlessAacConcatenation: true` 維持
- **部分修正の確認は単体シーンだけ書き出して時短する**:
  ```bash
  pnpm render:scene <Slug>-SceneXX --out projects/<slug>/exports/sceneXX.mp4
  ```
- **全体の本番書き出し**:
  ```bash
  pnpm render:scene <CompositionId> --out projects/<slug>/exports/<output>.mp4
  ```
- **Git 保管ルール**: `projects/*/exports/*.mp4` はコミットしない。完了した作品は `project.json` の `"status"` を `"archived"` に更新する。

---

## 6. 出荷前の必須関門（`flow-judge` — 辛口3体・全90点以上）

書き出しが終わっただけでは**絶対に「完成」と報告しない**。必ず **`flow-judge`**（`.claude/skills/flow-judge/SKILL.md`）を実行し、独立した辛口サブエージェント3体（①整合性・禁止ルール厳格チェックマン、②見て楽しいか・感動するか感情チェックマン、③世界水準MG・スマホ60fps滑らかさ・演出貢献度チェックマン）の**すべてから90点以上**を獲得してからユーザーへ提出する。
