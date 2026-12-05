# モーショングラフィックスCM 制作・保管ルール

複数の Google / Apple 風モーショングラフィックスCMを制作・保管するためのフォルダ構成と運用ルールです。

## 1. フォルダ構成

```text
.
├── src/
│   ├── index.ts                 # Remotion エントリーポイント
│   ├── Root.tsx                 # 全作品の Composition 登録窓口
│   └── shared/                  # 全作品で使い回す共通デザインシステム
│       ├── motion/              # スプリング物理プリセット・音ハメフック (useBeatSync 等)
│       ├── ui/                  # Apple/Google風 UIカード・ガラスモーフィズム・タイポグラフィ
│       └── shaders/             # 背景メッシュグラデーション・3D演出補助
├── projects/                    # 作品ごとのフォルダ（1作品 = 1ディレクトリ）
│   └── <YYYY-MM>-<slug>/        # 例: 2026-11-launch-cm/
│       ├── project.json         # メタデータ（title, fps, width, height, bpm, status）
│       ├── Composition.tsx      # 全体構成 + シーン別 Composition 定義
│       ├── scenes/              # シーン単位のコンポーネント (Scene01Intro.tsx 等)
│       ├── assets/              # BGM, audio_analysis.json, 独自SVG等
│       └── exports/             # 書き出し済み MP4（※Git管理外）
├── scripts/
│   ├── analyze-audio.py         # BGM から BPM/ビート/エネルギーを JSON 抽出
│   └── render-scene.mjs         # CPU/スマホ最適化設定でシーン単体・全体を MP4 書き出し
└── .venv/                       # 音ハメ解析用 Python 環境（※Git管理外）
```

## 2. 運用ルール

### ルール 1: 1作品1フォルダ（命名規則）
- 新しい CM を始める際は `projects/<YYYY-MM>-<slug>/`（例: `2026-12-app-teaser`）を作成する。
- 作品固有の素材やシーンは必ずその作品フォルダ内に閉じ込め、他作品でも使える汎用UI・モーション部品だけを `src/shared/` に昇格させる。

### ルール 2: シーン単位での独立設計と書き出し
- 各シーンは `scenes/Scene01...tsx` のように分割し、`Composition.tsx` で `<Slug>-Scene01` のように個別 ID でも登録する。
- 当面は編集ソフトで繋ぐ運用に合わせ、シーン単体で完結・書き出しできるようにし、音声繋ぎ目のクリックノイズ防止設定（`forSeamlessAacConcatenation: true`）を常に有効にする。
- 書き出しコマンド:
  ```bash
  pnpm render:scene <CompositionId> --out projects/<slug>/exports/scene01.mp4
  ```

### ルール 3: 音ハメは事前解析 JSON で決定論的に行う
- BGM にテンポ・ビートを合わせる際は、事前に Python 解析スクリプトを実行して `assets/audio_analysis.json` を生成する。
  ```bash
  pnpm analyze:audio projects/<slug>/assets/bgm.mp3 --fps 60
  ```
- アニメーションは必ず `useCurrentFrame()` と `spring()` / `interpolate()` / `audio_analysis.json` で駆動する。`requestAnimationFrame` や CSS `transition` / `Framer Motion` の時間ベースアニメーションは使わない（フレーム単位の再現性が崩れるため）。

### ルール 4: CPU・スマホでの滑らかな 60fps 再生品質を守る
- 標準フォーマット: **1920×1080（横）または 1080×1920（縦） / 60fps**。
- `scripts/render-scene.mjs` により、`imageFormat: 'png'`（文字・UIエッジの滲み防止）、`pixelFormat: 'yuv420p'`（iOS/Android ハードウェアデコード互換）、`colorSpace: 'bt709'`（色ズレ防止）、`crf: 17`、`-movflags +faststart`（Web/スマホ即時再生）を標準適用する。
- 4:2:0 サブサンプリングで細字が滲まないよう、1px の原色細字や極端な縮小表示は避け、ネイティブ解像度で鮮明に設計する。

### ルール 5: Git 保管とアーカイブ
- **Git に残すもの**: ソースコード（`src/`, `projects/*/scenes/`, `projects/*/Composition.tsx`, `project.json`）、`audio_analysis.json`、軽量な SVG 素材。
- **Git に含めないもの**: `projects/*/exports/*.mp4`（`.gitignore` で除外済み）。完成動画はローカルまたは GitHub Releases / 外部ストレージに保管する。
- 納品・完了した作品は `project.json` の `"status"` を `"archived"` に変更して区切る。
