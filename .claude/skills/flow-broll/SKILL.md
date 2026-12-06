---
name: flow-broll
description: Google Flow（Veo 3.1 - Lite）で低コスト（一律5クレジット）の背景動画・抽象モーション・短いインサートカットを量産する用途別スキル。flow-start の診断で「背景・抽象・短いインサート」が選ばれたときに、flow-base の共通チェック後に使用する。
---

# flow-broll — 低コスト背景・インサート量産（`Veo 3.1 - Lite`）

喋りや複雑なカメラ軌道を必要としない素材を、**`Omni 1.2 Flash`（720p＝24クレジット）の約 1/5 コスト（一律 5クレジット）** で量産する手順です。
**前提**: 先に `flow-base` の制作前チェックを済ませておくこと。

元データ: `docs/google-flow-playbook.md` / `docs/research/google-flow-lipsync-camerawork.md`

---

## 1. モデルと条件の固定

- **使用モデル**: **`Veo 3.1 - Lite`**
- **解像度・コスト**: `720p` **一律 5クレジット**（尺: `4秒` / `6秒` / `8秒`）
  - ※「素材（Ingredients）」モードを使う場合は **8秒限定**
- **最初から `720p` で OK**: 5クレジットと安価なため、360p 試作を挟まずそのまま生成して確認できる

---

## 2. 向いている用途・向かない用途（境界線）

| 判定 | 用途 |
| --- | --- |
| **◎ 最適（このスキルで進める）** | ・Remotion の背景に敷く抽象モーション（光の波、リボン、粒子、グラデーション）<br>・静的な風景や店内・商品の緩やかなインサートカット<br>・単純なパン / ティルト、短いループ演出<br>・プロンプトの当たり付け量産 |
| **× 不向き（別スキルへ戻す）** | ・人物の日本語リップシンク → **`flow-lipsync`**<br>・180°回り込み、FPV 飛行、複雑なカメラワーク → **`flow-camerawork`**<br>・精密な会話型部分編集 → **`flow-camerawork`**（`Omni 1.2 Flash`） |

---

## 3. コピペ用プロンプトテンプレート

動きを単純に保ち、文字・カット割り・BGM を入れないのが安定のコツです。

```text
One continuous shot, [背景・抽象モチーフまたは被写体: 例 soft warm golden light waves gently flowing across a clean cream background].
[緩やかな動き: 例 slow subtle drift / gentle ambient pan], minimal motion, smooth loop-friendly pacing.
Soft studio lighting, clean aesthetic. No camera cuts, no on-screen text, no audio.
```

---

## 4. 応用：人物と背景の分離合成パターン（CM 演出向け）

人物の背後にテロップや図形を回り込ませたい CM 演出では、以下の組み合わせを使います：

1. **背景動画**: このスキル（`Veo 3.1 - Lite` / **5クレジット**）で生成
2. **人物動画**: `flow-lipsync` または `flow-camerawork`（`Omni 1.2 Flash`）で **単色背景** を指定して生成
3. **合成**: **`flow-to-remotion`** で背景透過（FFmpeg 等）＋レイヤー合成（背景 → テロップ・図形 → 人物）を行う

---

## 5. 次のステップ

ダウンロードしたクリップを持って **`flow-to-remotion`** へ進み、Remotion 上でトリム・レイヤー合成・音ハメ・60fps 書き出しを行う。
