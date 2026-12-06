---
name: flow-motiongraphic
description: Remotion を使ってモーショングラフィックス演出（UIカード・図形・タイポグラフィ・背景メッシュ・音ハメ演出）を0クレジットで作る任意スキル。使う場合のみ実行し、不要な案件ではスキップする。途中の閃きで特定シーンだけ追加・修正するときも単体で起動できる。
---

# flow-motiongraphic — モーショングラフィックス制作（任意・0クレジット）

Apple / Google 風の UI・図形・タイポグラフィ・背景モーションを **Remotion（0クレジット）** で作る工程です。
- **任意工程**: モーショングラフィックスを使わない動画（実写素材＋シンプルテロップのみ等）では **スキップ可能**。
- **単体でも合成でも使える**: Flow 動画なしの完全モーショングラフィックス CM にも、Flow 動画の上乗せ・背面回り込み演出にも使える。

元ルール: `docs/studio-workflow.md`

---

## 1. 使うパターンを選ぶ

1. **単体シーン（Flow なし）**: UIカード、タイポグラフィ、シェイプ、背景メッシュだけで1シーンを構成
2. **Flow 動画の上乗せ**: `flow-lipsync` / `flow-camerawork` / `flow-broll` の映像の上に、強調テロップ・図形・アイコン・バッジを重ねる
3. **分離合成（人物の背面に回り込ませる）**: `flow-broll`（背景）→ **このスキル（図形・大文字テロップ）** → 背景透過した人物動画（`Omni 1.2 Flash`）の順に重ねる

---

## 2. 実装ルール（再現性・スマホ品質の維持）

- **作品フォルダ内に閉じる**: `projects/<YYYY-MM>-<slug>/scenes/SceneXX.tsx` に作成し、他作品でも使い回せる汎用部品だけを `src/shared/`（`motion/`, `ui/`, `shaders/`）に置く
- **決定論アニメーション厳守**: 必ず `useCurrentFrame()` と `spring()` / `interpolate()` / `audio_analysis.json` で駆動する（`requestAnimationFrame` や CSS `transition` / 時間ベースのアニメーションは使わない）
- **4:2:0 圧縮での滲み防止**: 1px の原色細字や極端な縮小表示を避け、ネイティブ解像度（`1920×1080` または `1080×1920`）で鮮明に設計する

---

## 3. 途中修正・閃き追加の最短ルート

「このシーンにだけキラーン演出を足したい」「UIカードの色・動きを変えたい」といった途中変更は、**構成や Flow 素材を触らず該当の `SceneXX.tsx` だけ編集**し、単体シーン書き出しで確認します：

```bash
pnpm render:scene <Slug>-SceneXX --out projects/<slug>/exports/sceneXX.mp4
```

---

## 4. 次のステップ

シーンが完成したら **`flow-to-remotion`** で全体構成（`Composition.tsx`）へ組み込み、音ハメ・60fps 書き出しを行う。
