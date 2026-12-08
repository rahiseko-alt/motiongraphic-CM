---
name: flow-camerawork
description: Google Flow（Omni 1.2 Flash）でテキスト指示によるカメラワーク（寄り・引き・横移動・180度回り込み・FPV通過）や、既存素材からの別アングル・小道具差し替えを作る用途別スキル。flow-start の診断で「カメラワーク・別アングル展開」が選ばれたときに、flow-base の共通チェック後に使用する。
---

# flow-camerawork — カメラワーク・別アングル生成（`Omni 1.2 Flash`）

カメラを滑らかに動かすカットや、既存素材（Ingredient）を保ったまま別アングル・要素差し替えを作る手順です。
**前提**: 先に `flow-base` の制作前チェック（必要なら3パネル・キャラシート作成）を済ませておくこと。

元調査: `docs/research/google-flow-lipsync-camerawork.md` / `docs/research/google-flow-lipsync-camerawork-x.md`

---

## 1. プロンプトの基本構造（鉄則）

Google DeepMind 公式ガイドおよび検証で安定する順番を守ります。
> **① カメラ（ショット・動き）→ ② スタイル → ③ 照明 → ④ 場所 → ⑤ アクション（被写体と動き） → ⑥ 音**

- **必ず先頭にカメラ指示＋ワンカット接頭辞**を置く: `One continuous shot, single unbroken take, no camera cuts.`
- **速度は必ず抑える**: `slow, subtle, steady` または `at a slow, steady speed` を添える
- **1カットにつき動きは1方向だけ**: 複数方向を同時に混ぜない

---

## 2. カメラワーク別コピペ対応表

| 動作名 | 英語標準フレーズ（コピペ用） | 安定させるコツ | NG例 |
| --- | --- | --- | --- |
| **ゆっくり寄り（Push-in）** | `Medium close-up, one continuous shot, slow steady push-in toward [対象].` | `starts medium, ends close-up`, `subject does not move` で終点固定 | 高速ズーム単独 |
| **ゆっくり引き（Pull-out）** | `One continuous shot, slow steady pull-out revealing the surroundings.` | 終点で見せたい周囲を明記 | 急激な引き |
| **横移動（Truck / Pan）** | `One continuous shot, camera trucks left/right at walking speed.` / `slow lateral pan` | 被写体との距離を一定に保つ | 縦横の同時移動 |
| **回り込み（Orbit / 180°）** | `One continuous shot, rotate the camera 180 degrees smoothly around the subject, keep subject centered and face consistent.` | 必ず3パネル・キャラシートを「素材」で渡す | 高速360度 |
| **俯瞰 / 煽り** | `high angle looking down (10-15 degrees)` / `low angle looking up (10-15 degrees)` | 角度を数値で指定する | 極端な歪み指示 |
| **FPV ドローン通過（2画像間）** | `Continuous FPV drone flight starting from [Photo A], smoothly flying forward into [Photo B], single unbroken take.` | 後半（最後1秒等）に不要物が湧く場合があるため `flow-to-remotion` で手前トリム前提 | 最後1秒まで使い切る前提 |

※現在 UI にカメラワーク専用プリセットボタンはないため、すべて上記テキストで指示する。

---

## 3. パターン別テンプレート

### パターン1：新規カメラワーク生成（例：寄り）
```text
In a single continuous shot, [被写体とスタイル・照明・場所].
The camera starts in a medium shot and moves straight forward at a slow, steady speed, stopping in a close-up.
Subject remains still. Soft natural lighting. No camera cuts, no on-screen text.
```

### パターン2：既存素材（Ingredient）からカメラアングルだけ変える
```text
Keep everything in the input video / reference identical: subject appearance, clothing, pose, lighting, background, expression.
Change only the camera angle and movement to [希望アングル: 例 over-the-shoulder / wide shot / macro close-up on the product].
Slow, subtle, steady. Single continuous shot. Preserve all details.
```
- **肩越し補足**: `from behind the shoulder, soft foreground blur on head and shoulder`
- **商品マクロ補足**: 形・ロゴの維持を明記

### パターン3：動きとカメラを保ったまま被写体・小道具だけ差し替える（3要素分離構文）
```text
Replace [変える対象: 例 the coffee cup in her hand] with [新しい見た目詳細: 例 a bouquet of sunflowers].
Keep the exact same walking motion, hand timing, camera movement, and background unchanged.
Maintain consistent lighting and framing from the reference clip. Leave everything else completely unchanged.
```

### パターン4：単一クリップ内マルチショット制御＋物理剛性ロック（検証済み・6クレジットで3ビート完結）
`Omni 1.2 Flash`（6秒・360p=6クレジット）で、**2秒刻みのタイムスタンプ**と**物理剛性ロック（`rigid geometry, no morphing, zero texture sliding`）**を併用すると、極マクロ→高速ホイップパン→オービット着地まで1生成で破綻なく繋げる（クレジット削減＆商品形状維持に極めて有効）：
```text
[00:00-00:02] Extreme macro slow-motion shot of [マクロ動作: 例 a single luminous golden serum drop falling from a glass pipette into calm warm water], crisp ripples expanding, rigid geometry, no morphing.
[00:02-00:04] Rapid whip pan right with motion blur strictly in background, landing on [主役被写体] in warm sunlight, crisp focus, zero texture sliding.
[00:04-00:06] Slow cinematic orbital push-in around [主役被写体] as golden caustic light shimmers, quiet luxury commercial, no text, no watermark.
```

---

## 4. 生成 → 点検 → リカバリー

1. `flow-base` の2段階生成に従い、まず **`Omni 1.2 Flash` / `360p`（6クレジット）** で軌道の破綻・ジャンプカットがないか確認する
2. 激しいアクション（格闘・スポーツ等）はスローになりやすいため、緩やかな演出に寄せる
3. 微修正は **1回1箇所＋`leave the rest unchanged`**。縦横比の後変更は禁止
4. `360p` で合格したら **`720p`（24クレジット）** で本番生成してダウンロードする

---

## 5. 次のステップ

ダウンロードしたクリップを持って **`flow-to-remotion`** へ進み、使える区間のトリム（特に FPV 後半など）・テロップ・音ハメ・60fps 書き出しを行う。
