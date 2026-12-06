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

## 2. 切り出し・繋ぎ・レイヤー合成

- **使える区間だけトリム**: Flow クリップの後半が崩れている場合（FPV の最後 1 秒など）は良い区間だけを切り出す
- **カット繋ぎ・長尺化は Remotion 側で行う**: シーン単位で配置し、トランジション・結合を行う
- **分離合成（必要な場合）**: 背景動画（`Veo 3.1 - Lite`）→ モーショングラフィックス・テロップ → 背景透過した人物動画（`Omni 1.2 Flash`）の順に重ねる

---

## 3. テロップ・文字・ロゴの描画

- 文字・テロップ・ロゴは **すべて Remotion 側でネイティブ描画** する（Flow で作らない）
- 4:2:0 圧縮での滲みを防ぐため、**1px の原色細字や極端な縮小表示を避け**、ネイティブ解像度で設計する
- アニメーションは必ず `useCurrentFrame()` と `spring()` / `interpolate()` で駆動する

---

## 4. 音声合成・BGMダッキング（音声がある場合）

- 画面外ナレーション・BGM・リップシンク差し替え音声は Remotion 側で合成する（音声不要ならスキップ）
- 人物の喋り区間（`flow-lipsync`）では **BGM ダッキング** を入れる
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
