# Auto Video AI Research Digest（7カテゴリ定期リサーチ台帳）

`.claude/skills/flow-research-loop/SKILL.md` に基づく、AI動画生成ノウハウの定期リサーチ・実機検証・スキル化ログです。

## ステータス凡例
- `CANDIDATE`: 一次情報から抽出済み（実機検証待ち）
- `VERIFIED_EFFECTIVE`: 実機検証で効果を確認済み（該当 `flow-*` スキルへ昇格済み）
- `REJECTED`: 検証の結果、効果薄／再現性なし／非対応（理由を記録し不採用）

## 対象 7 カテゴリ
1. 再現性（Reproducibility）
2. イラスト生成（Illustration Generation）
3. キャラ維持（Character Consistency）
4. カメラワーク（Camera Work）
5. カットワーク（Cut Work & Pacing）
6. イントネーション（Japanese Intonation & Lip-Sync）
7. それ以外（Other High-Impact）

---

## 2026-12-28 リサーチバッチ（5件・新規領域補完）

### 1. 再現性 / 7. それ以外

#### 1-5. FFmpeg `deflicker`＋`nlmeans` 連結によるAI動画の輝度フリッカー＆テクスチャ沸騰除去
- **Status**: `CANDIDATE`
- **Source**: renderio.dev / nico-lab.net / unifab.ai（2025–2026）
- **Concrete Recipe**: アップスケール前処理として `ffmpeg -i in.mp4 -vf "deflicker=size=8:mode=am,nlmeans=s=5:p=3:r=7" -c:v libx264 -crf 18 -preset slow -c:a copy out.mp4` を単一パス適用（`s>10` はプラスチック化するため `s=3〜6` 厳守）。
- **Expected Impact**: 0クレジットでAIクリップのチラつき・質感ザワつきを抑制。
- **Low-Cost Test**: **0クレジット**（ローカル FFmpeg Before/After 比較）。

### 4. カメラワーク / 2. イラスト生成

#### 4-5. Veo 3.1 / Omni「時間軸アンカー照明推移（昼→夜ネオン反射）」＆「布・髪の質量＋外力トリガー物理」
- **Status**: `CANDIDATE`
- **Source**: wireflow.ai / veed.io / pixazo.ai / google.com（2025–2026）
- **Concrete Recipe**: 照明推移は `[00:00-00:03]` 曇天 → `[00:03-00:06]` 薄暮ネオン → `[00:06-00:08]` 夜間と段階分割＋反射アンカー（`wet asphalt puddles` 等）明示。布・髪物理は素材質量（`lightweight silk` / `heavy wool`）＋外力ドライバ＋構造制約（`tailored structure, natural gravity pull`）の3点セットで指定。
- **Expected Impact**: 照明変化フリッカーと衣装・髪のゼリー状モーフィングを抑制。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p`）。

### 5. カットワーク（Cut Work & Pacing）

#### 5-6. 日本語ショート「PAS法 × シームレスループ（ウロボロス接続）」台本＆1–2f境界一致設計
- **Status**: `CANDIDATE`
- **Source**: note.com / mazenture.com / lemon-works.com（2025–2026）
- **Concrete Recipe**: 30〜45秒尺を P(0–3s問題)→A(3–10s共感煽り)→S(10–25s解決)→Loop接続 で組み、末尾の未完結句が冒頭0秒へ文法的・意味的に直結するウロボロス台本＋末尾1–2fと冒頭1–2fの構図・音声トーン一致で無音停止なしの2周目遷移を作る。
- **Expected Impact**: 違和感ゼロのループ視聴による維持率100%超え構造を再現。
- **Low-Cost Test**: **0クレジット**（Remotion タイムライン検証）。

### 7. それ以外（Other High-Impact）

#### 7-7. Remotion `@remotion/paths` (`evolvePath`) × Variable Fonts × SVG `<mask>` キネティックタイポ
- **Status**: `CANDIDATE`
- **Source**: remotion.dev / github.com / remocn.dev（2025–2026）
- **Concrete Recipe**: `@remotion/paths` の `evolvePath(springProgress, d)` を SVG `<mask>` 内の極太ストロークへ適用し、被マスク側 `<text>` の CSS `fontVariationSettings` を `interpolate()` 連動させて線画軌跡リビール＋可変ウェイト伸縮を同時駆動。
- **Expected Impact**: 0クレジット・60fps決定論で商業級の光学マスク＆可変フォント演出を実装。
- **Low-Cost Test**: **0クレジット**（Remotion 試作検証）。

#### 7-8. FFmpeg `minterpolate` 24fps→60fps 光学フロー補間（`aobmc`＋`vsbmc=1`＋`scd=fdiff`）＆2Dアニメ適用禁止ガード
- **Status**: `CANDIDATE`
- **Source**: ffmpeg.org / ffmpeglab.com / reddit.com（2025–2026）
- **Concrete Recipe**: 実写24fps AIクリップを60fps化する際はゴーストが出る `blend` を禁止し `minterpolate='fps=60:mi_mode=mci:mc_mode=aobmc:vsbmc=1:scd=fdiff:search_param=16'` を使用。2Dセルアニメ線画はゴム歪みが出るため適用禁止。
- **Expected Impact**: 24fps実写AI素材を60fps案件へ馴染ませる際のゴースト・線画破壊事故を回避。
- **Low-Cost Test**: **0クレジット**（ローカル FFmpeg 検証）。

---

## 2026-12-26 リサーチバッチ（5件・新規領域補完）

### 4. カメラワーク / 1. 再現性

#### 4-3. Veo 3.1 / Google Flow「First & Last Frame 補間（Frames to Video）」の役割分担プロンプト設計
- **Status**: `CANDIDATE`
- **Source**: flowveo3.com / replicate.com / google.com（2025–2026）
- **Concrete Recipe**: Nano Banana で同一スケール・配色の起点／終点ペアを作成し Frames to Video へ投入。プロンプトには両端の被写体描写を書かず、**間の物理経路・カメラ軌跡（例: `smooth 180-degree camera arc movement`）・照明推移・SFX** のみに専念させる。
- **Expected Impact**: ビフォーアフター変身や180°オービットでの中間モーフィング破綻を抑制。
- **Low-Cost Test**: **0クレジット**（`Nano Banana 2.1` ペア）＋ **5〜6クレジット**（`Veo 3.1 - Lite` / `Omni 1.2 Flash` `360p`）。

#### 4-4. Veo 3.1 / Omni「3層深度レイヤー（Foreground/Midground/Background）＋単一軸 Rack Focus 構文」
- **Status**: `CANDIDATE`
- **Source**: veed.io / invideo.io / kenerateai.com（2025–2026）
- **Concrete Recipe**: 冒頭にカメラ・レンズ指定を置き、Foreground（前景ボケ枠）／Midground（主被写体）／Background（遠景ボケ）の3層を明示。フォーカス送りは `Rack focus from [A] to [B], 85mm lens, shallow depth of field` と起点・終点を明記し、1クリップ内は単一軸1種・フォーカス移動1回に制限。
- **Expected Impact**: AI動画特有の平面感を脱却し、商業シネマ級の奥行きと視線誘導を再現。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p`）。

### 5. カットワーク / 7. それ以外

#### 5-5. 縦型ショート（1080×1920）テロップ黄金律（4文字/秒・UIセーフゾーン厳密px）＋ Google `BudouX` 意味単位改行
- **Status**: `CANDIDATE`
- **Source**: zva.co.jp / note.com (BudouX) / raccoon.ne.jp（2025–2026）
- **Concrete Recipe**: TikTok/Reels/Shorts 共通セーフゾーン（上 `288px`・下 `672px`・左 `65px`・右 `192px`）・表示速度 **4文字/秒**・1画面最大 **15〜20文字（7〜10文字×2行）** を基準とし、Remotion テロップへ JS 版 Google `budoux` を組み込んで文節改行を決定論化。
- **Expected Impact**: UI被り・不自然な単語分断・読み切れ離脱を 0クレジットで構造的に防止。
- **Low-Cost Test**: **0クレジット**（Remotion セーフゾーン検証）。

### 6. イントネーション（Japanese Intonation & Lip-Sync）

#### 6-5. 商用CM向け日本語TTS韻律設計（VOICEVOX `pauseLengthScale` vs AivisSpeech 音質劣化罠＆`tempoDynamicsScale`）
- **Status**: `CANDIDATE`
- **Source**: qiita.com / GitHub (AivisSpeech Engine) / note.com（2025–2026）
- **Concrete Recipe**: VOICEVOX は `speedScale=1.10–1.25`・`pauseLengthScale=0.6–0.8`・`intonationScale=1.1–1.3` が商用CM基準。一方 **AivisSpeech Engine は `pauseLength` / `pauseLengthScale` 変更で音質劣化する公式注意あり**のため変更禁止とし、独自パラメータ **`tempoDynamicsScale`** と原稿側の読点・三点リーダー・改行で間を制御。
- **Expected Impact**: 商用CMナレーションのテンポ最適化と AivisSpeech API 音質劣化事故を防止。
- **Low-Cost Test**: **0クレジット**（ローカル API 比較）。

### 7. それ以外（Other High-Impact）

#### 7-6. FFmpeg `-filter_complex` ネイティブ「フィルムグレイン＋赤橙ハレーション」による複数AIクリップ質感統一
- **Status**: `REJECTED`（2026-12-28 実機検証・0クレジット：`C2_crane_jib_city_twilight_1080p.mp4` へそのまま適用したところ、`yuv420p` 空間での `eq`＋`colorchannelmixer`＋`blend=all_mode=screen` がU/V色差面ごと合成してしまい画面全体が紫・マゼンタ被り（`DIFF=36.53`）に破綻。スキル化不可。採用する場合は `format=gbrp` RGB空間での厳密な輝度マスク抽出、または単体の微細グレイン `noise=alls=5:allf=t+u` のみに限定すること）
- **Source**: strayspark.studio / github.com / medium.com（2025–2026）
- **Concrete Recipe**: （上記 YUV 破綻のためそのままの使用は非推奨）
- **Expected Impact**: 不採用（検証済みガード知見のみ記録）。
- **Low-Cost Test**: 検証完了・不採用（0クレジット）。

---

## 2026-12-25 リサーチバッチ（5件・新規領域補完）

### 1. 再現性（Reproducibility）

#### 1-4. Veo 3.1 / Omni「肯定制約フレーミング（Positive Framing）」による否定語トークン誤発火の回避
- **Status**: `CANDIDATE`
- **Source**: Google Cloud / Vertex AI Veo 3.1 Prompting Guide / screenweaver.ai / prompt-architects.com（2025–2026）
- **Concrete Recipe**: メインプロンプト内の `no blur` / `don't show buildings` 等の否定命令は対象名詞へ逆に注意を割くため廃止し、`crisp edges, stable lighting, sharp focus` のようにあるべき状態を肯定語で埋め尽くす。除外指定は専用 `negativePrompt` フィールドがある経路のみに分離。
- **Expected Impact**: 否定語トリガーによる意図しない背景物・ブラー・文字の誤出現を抑制。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p` A/B比較）。

### 2. イラスト生成 / 4. カメラワーク

#### 2-6. 2Dアニメ「2コマ打ち（Animated on Twos）」＋スミアフレーム／局所インパクトフレーム指定
- **Status**: `CANDIDATE`
- **Source**: apimodels.app / vidguy.ai / invideo.io（2025–2026）
- **Concrete Recipe**: クリーンな2Dセル画を First-Frame I2V 投入し、`2D hand-drawn cel animation, animated on twos at 12fps, stylized hand-drawn smear frames instead of digital motion blur` を明記。インパクトフレームは `[00:03-00:04] 2-frame high-contrast monochrome impact frame burst` のように単一ビートへ局所限定。
- **Expected Impact**: AI特有のヌルヌル3D補間を消し、商業アニメ作画のキレを再現。
- **Low-Cost Test**: **0クレジット**（`Nano Banana 2.1`）＋ **6クレジット**（`Omni 1.2 Flash` `360p`）。

### 3. キャラ維持 / 6. イントネーション

#### 3-3. マルチキャラ対話の空間ブロッキング＋コロン・括弧話者タグ（Speaker Attribution）
- **Status**: `CANDIDATE`
- **Source**: prompt-architects.com / magichour.ai / lzyprompt.com（2025–2026）
- **Concrete Recipe**: 冒頭で画面位置を明示（`On the left, ... On the right, ...`）し、`[Character + Physical Gesture] + [Speaker Tag]: (Delivery Note) "Exact Dialogue"` 形式で厳密紐づけ。4〜8秒クリップ内の総発話量は日本語25〜35文字目安に制限。
- **Expected Impact**: 2人掛け合いCMでの声入れ替わり・リップシンク混線を低減。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p`）。

### 7. それ以外（Other High-Impact）

#### 7-4. FFmpeg `midequalizer` / `lut3d` / `haldclut` によるマルチAIクリップ自動カラーマッチング
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-26 実機検証済み・0クレジット：`S3_C` 5600K朝公園クリップを `S3_A` 3800K夕暮れアンカーへ `[0:v][1:v]midequalizer=planes=15` で自動合わせ込み → LAB色差 `48.20 → 23.91`（**50.4%低減**）・肌色破綻なしの自然暖色統一を目視確認 → `.claude/skills/flow-to-remotion/SKILL.md` へ昇格済み）
- **Source**: medium.com / jeffgeerling.com / heja.hu（2025–2026）
- **Concrete Recipe**: 別生成AIクリップ間の色被り・コントラスト差を Remotion 投入前に FFmpeg で決定論的に統一（自動基準合わせ: `ffmpeg -i drift.mp4 -i anchor.mp4 -filter_complex "[0:v][1:v]midequalizer=planes=15" -c:v libx264 -crf 18 matched.mp4`、共通ルック固定: `-vf "lut3d=master.cube"`）。
- **Expected Impact**: 0クレジットでカット繋ぎ目の色味・露出ジャンプを商業グレーディング水準へ統一。
- **Low-Cost Test**: 検証完了（0クレジット）。

#### 7-5. FFmpeg 2パス線形 `loudnorm`（EBU R128 `-14 LUFS` / `TP=-1.0`）＋ `-50〜-60 dBFS` ルームトーン糊付け
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-25 実機検証済み・0クレジット：`BeautyPortfolio_45s.mp4` `-14.87 LUFS / -1.44 dBTP` → `-c:v copy` 映像無劣化のまま約3秒で厳密 **`-14.00 LUFS / -1.00 dBTP`** へ到達 → `.claude/skills/flow-to-remotion/SKILL.md` へ昇格済み）
- **Source**: dev.to / qiita.com / ffmpeg-micro.com（2025–2026）
- **Concrete Recipe**: 単パス `loudnorm`（無音区間のポンピング）を避け、Pass 1 で `loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json` 実測値を取得し、Pass 2 で `-c:v copy -ar 48000 -af "loudnorm=...:linear=true" -c:a aac -b:a 320k` を適用して映像無劣化のままSNS標準 `-14 LUFS` / `-1.0 dBTP` にロックする。
- **Expected Impact**: SNS変換時のクリップ歪み・無音ポンピング・音量不足を一括解消。
- **Low-Cost Test**: 検証完了（0クレジット）。

---

## 2026-12-09 リサーチバッチ（6件・新規領域補完）

### 1. 再現性（Reproducibility）

#### 1-3. ケルビン色温度（Kelvin Anchor）＋光源固定によるマルチカット照明・色味ドリフト防止
- **Status**: `CANDIDATE`
- **Source**: skywork.ai / fal.ai / veed.io（2025–2026）
- **Concrete Recipe**: `moody` / `cinematic` 等の抽象語を排し、全カット共通ブロックに `Warm 3200K tungsten key light, soft amber rim light` 等の光源＋ケルビン数値を一言一句固定し、ネガティブに `inconsistent lighting, shifting color temperature, auto-exposure flicker, color grade drift` を併記。
- **Expected Impact**: 複数カット連続生成時のホワイトバランス揺れ・自動露出フリッカーを抑制。
- **Low-Cost Test**: **0クレジット**（`Nano Banana 2.1` 2カット比較）または **6クレジット**（`Omni 1.2 Flash` `360p`）。

### 2. イラスト生成 / 3. キャラ維持

#### 2-5. Nano Banana 3×3 コンタクトシート（9カット一括生成→単一パネル再抽出）による商材・画風ロック
- **Status**: `CANDIDATE`
- **Source**: picxstudio.com / nanobananaprompts.ai / nanoprompts.org（2025–2026）
- **Concrete Recipe**: 基準画像を添付して `clean 3x3 storyboard contact sheet, no text, no watermarks, no thick borders, 100% strict subject/label consistency` で9アングルを一括生成し、採用カットのみ二次プロンプトで `extract [Row, Col] panel at full resolution` として単一高解像度化して I2V Start Frame へ渡す。
- **Expected Impact**: 全カットの顔・商品ラベル・配色を一発統一し、単純クロップ拡大による劣化を回避。
- **Low-Cost Test**: **0クレジット**（`Nano Banana 2.1` / `Pro`）。

### 4. カメラワーク（Camera Work）

#### 4-2. Google Flow「Extend（差分プロンプト）」vs「Jump To」使い分け＆境界2–4fトリム研磨
- **Status**: `CANDIDATE`
- **Source**: veo3ai.io / digiwebinsight.com / dreamdrive.ai（2025–2026）
- **Concrete Recipe**: Extend（8秒超ワンカット延長）では元プロンプト全文を再貼付せず「次の動作・カメラ変化の差分（Delta）＋音響トーン」のみ記述。別アングル切替は SceneBuilder の Jump To に限定し、延長境界の微小スタッターは Remotion 側で前後 **2〜4フレーム** トリムする。
- **Expected Impact**: 8秒超ワンカットの動作巻き戻し・接続カクつきを解消。
- **Low-Cost Test**: **6クレジット**（既存クリップへ Extend 1回検証）。

### 5. カットワーク（Cut Work & Pacing）

#### 5-4. 日本語CM 15秒/30秒「緩急コントラスト＆0.3–0.5秒の無音の溜め（間）」設計
- **Status**: `CANDIDATE`
- **Source**: itto-create.co.jp / mealrecords.jp / no-lang.com / pencre.com（2025–2026）
- **Concrete Recipe**: 勢い区間（0.5〜1.0s短カット）と情緒区間（2.0s以上）の緩急差を設計し、決定的なセリフ直後・表情ピークに **0.3〜0.5秒（18〜30f）の無音の溜め（間）** を挿入。納品尺は前後 0.5s のノンモン（無音境界）を確保。
- **Expected Impact**: 情報過多な「うるさいAI動画」を脱し、ブランド記憶に残る商用CMの呼吸感を再現。
- **Low-Cost Test**: **0クレジット**（Remotion タイムライン検証）。

### 6. イントネーション（Japanese Intonation & Lip-Sync）

#### 6-4. Veo 3.1 / Omni 音響3層分離プロンプト（`Dialogue` / `SFX` / `Ambient noise`）によるデッドエア回避
- **Status**: `CANDIDATE`
- **Source**: prompt-architects.com / ltx.io / eastondev.com（2025–2026）
- **Concrete Recipe**: `[Visual Core]` 直後に `Dialogue:`（動作・表情トリガー＋直引用）、`SFX:`（画面内物質に紐づくフォーリー）、`Ambient noise:`（空調・ルームトーン）を必ず3層分離記述し、発話前後の不自然な無音真空（dead air）を防ぐ。
- **Expected Impact**: 発話前後の不自然な無音真空を解消し、口パク・効果音・空間音響の同時生成精度を向上。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p`）。

### 7. それ以外（Other High-Impact）

#### 7-3. Remotion `@remotion/motion-blur`（`<Trail>` / `<CameraMotionBlur>`）キネティックタイポ高速化＆コンテキスト罠回避
- **Status**: `CANDIDATE`
- **Source**: remotion.dev（Motion Blur / CameraMotionBlur / Context）（2025–2026）
- **Concrete Recipe**: タイポ残像は軽量 `<Trail>`、実写風ブラーは `<CameraMotionBlur samples={5〜10} shutterAngle={180}>`（Studio中は `disabledInPreview`）。対象は `<AbsoluteFill>` 固定、`useCurrentFrame()` は必ずラッパー内部の子コンポーネントで呼び出し、書き出しは `--concurrency=1〜2` でメモリ枯渇を防止。
- **Expected Impact**: キネティックタイポや高速遷移に商業級の光学ブラーを付与しつつ 60fps レンダ負荷を抑制。
- **Low-Cost Test**: **0クレジット**（Remotion 検証）。

---

## 2026-12-08 リサーチバッチ（09:00 追加・ギャップ補完 5件）

### 2. イラスト生成 / 美容・商材マクロ表現

#### 2-3. 脱「AIプラスチック肌」物理トークン設計（Micro-Relief & Subsurface Scattering）
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-09 実機検証済み：`Nano Banana 2.1` 0クレジット・Drive ID `1ehV-hfAQvO68wq6aQgFrXtDDmwHNxX_A` にて商業美容誌レベルの毛穴・微細凹凸・自然窓光ツヤ・脱プラスチック肌を実証 → `.claude/skills/flow-base/SKILL.md` へ昇格済み）
- **Source**: note.com / rocketoolz.com（2025–2026）
- **Concrete Recipe**: `flawless` 等を廃し `natural human skin texture, visible microscopic pores, subtle vellus hair (peach fuzz), realistic epidermal micro-relief, subsurface scattering, soft side-diffused studio lighting, zero plastic skin smoothing, no airbrushed, no waxy texture` を明示。
- **Expected Impact**: 美容CMの蝋人形・プラスチック肌を排除し、100mmマクロ級の素肌ツヤを再現。
- **Low-Cost Test**: 検証完了（0クレジット）。

#### 2-4. 落下液滴＆ガラス屈折・コースティクス（First-Frame I2V＋光学物理語彙）
- **Status**: `CANDIDATE`
- **Source**: prompt-architects.com / DeepMind Veo 3.1 Guide（2025–2026）
- **Concrete Recipe**: 先に静止画で容器を確定し First-Frame I2V として投入＋`100mm macro lens, f/2.8, a single viscous serum droplet detaching and falling in extreme slow-motion, glass-like internal refraction, dancing caustic light webs, no flickering, no morphing liquid, no floating droplets`＋SFX併記。
- **Expected Impact**: 1滴落下・ガラス屈折・コースティクス揺らぎの破綻・浮遊を抑制。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p` I2V）。

### 3. キャラ維持 / 声の一貫性

#### 3-2. Timbre Anchor Token（物理的声帯記述）反復＋同一Flowセッション固定による声質ロック
- **Status**: `CANDIDATE`
- **Source**: dreamdrive.ai / note.com（2025–2026）
- **Concrete Recipe**: 抽象語（female voice）を避け `soft warm Japanese alto voice with gentle chest resonance, slight breathy timbre, close-mic dry room acoustics` 等の解剖学・音響記述を全カットで一言一句反復＋同一 Flow プロジェクト内で連続生成。3カット以上の商用厳格案件は固定TTS（AivisSpeech等）へフォールバック。
- **Expected Impact**: 複数カットの日本語CMで「カットごとに別人声」になる現象を抑制。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p` 比較）。

### 5. カットワーク / 構成

#### 5-3. 縦型ショート 0–1.5秒「テキストレス視覚フック」3定型
- **Status**: `CANDIDATE`
- **Source**: ugccopilot.ai / shortgenius.com（2025–2026）
- **Concrete Recipe**: ①**Zero-Frame Wind-Up**（Frame 0を物理エネルギー最大瞬間＋0.3s硬質SFX）、②**State-Change Match Cut**（0.0s→0.4sで極端な状態差をスマッシュカット）、③**Dutch-Angle Punch-In**（0.0–0.8sのみ7–12°傾斜＋115%→0.9s音フックで0°水平スナップ復帰）。
- **Expected Impact**: 説明テロップに頼らない冒頭1.5秒の親指停止率と高級感の両立。
- **Low-Cost Test**: **0クレジット**（Remotion実装で検証）。

### 6. イントネーション / 感情制御

#### 6-3. 英語ディレクション分離＋商用安全Deliveryタグ＋`(no subtitles)` 強制ガード（セーフティ誤爆回避つき）
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-09 実機検証済み：`Omni 1.2 Flash` `360p` 6クレジット・Drive ID `1VaiqwIyCpWnR0dgnv-TWt1sYd20kWyXv` にて実証 → `.claude/skills/flow-lipsync/SKILL.md` へ昇格済み。**重要発見**: 外部ブログ推奨の `intimate` / `breathy whisper` / `chest resonance` は人物クローズアップで Google Flow のセーフティ誤爆を起こすため禁止し、`soft, composed, slow deliberate luxury skincare commercial tone` へ置換することで1発成功・焼き込み字幕ゼロ・自然リップシンクを確認）
- **Source**: veo3ai.io / mj-lab.com / genai-ai.co.jp（2025–2026）＋実機検証補正
- **Concrete Recipe**: 映像・発話ディレクションは英語、セリフのみ短い日本語1文に分離。ラグジュアリー系はセーフティ誤爆語を避け `Delivery: soft, composed, slow deliberate luxury commercial tone, brief natural pause before speaking` を指定し、末尾に `(no subtitles, no on-screen text)` を必須付与。
- **Expected Impact**: 日本語イントネーション平坦化回避＋セーフティ誤爆回避＋焼き込み字幕ハルシネーション防止。
- **Low-Cost Test**: 検証完了（6クレジット）。

---

## 2026-12-08 リサーチバッチ（全7カテゴリ・12件）

### 1. 再現性（Reproducibility）

#### 1-1. Frozen-Block JSON プロンプト設計（マルチショット再現性固定）
- **Status**: `CANDIDATE`
- **Source**: veo3ai.io / jsonpromptstudio.com（2025–2026）
- **Concrete Recipe**: `global_style`・`subject`（`character_id`＋外見記述）・`seed` を不変ブロック（Frozen Block）として固定し、カットごとに `camera` と `subject.action` のみ差し替える。
- **Expected Impact**: 複数カット間の照明・色味・服装ドリフトを抑制し、Git差分管理が可能。
- **Low-Cost Test**: `Omni 1.2 Flash` `360p`（6クレジット）×2カットで `camera.shot_type` のみ変えて比較。

#### 1-2. Veo 3.1 / Omni 公式タイムスタンプ・プロンプト（`[00:00-00:02]`）による単一クリップ内マルチショット制御
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-08 実機検証済み：`Omni 1.2 Flash` `360p` 6クレジット・Drive ID `1fmdT19DL8vRoO9UO885Rs2rC0O6sMiHx` にて `0.4–1.4s` 極マクロ液滴落下 → `2.4s` ホイップパン → `3.4–5.4s` ボトルオービットの3ビート切替が1クリップ内で破綻ゼロで再現 → `.claude/skills/flow-camerawork/SKILL.md` へ昇格済み）
- **Source**: Google Cloud / DeepMind Official Prompting Guide（2025後半–2026）
- **Concrete Recipe**: 1本の6〜8秒生成内で `[00:00-00:02]` / `[00:02-00:04]` / `[00:04-00:06]` と2秒刻みにアングル切替＋SFXを記述し、1生成で複数カットを完結させる。
- **Expected Impact**: クレジット削減とカット跨ぎの顔・衣装ブレ同時削減。
- **Low-Cost Test**: 検証完了（6クレジット）。

### 2. イラスト生成（Illustration Generation）

#### 2-1. 物理的微細ノイズ固定（Material Anchoring）による脱「AIプラスチック光沢」
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-08 実機検証済み：`Nano Banana 2.1` 0クレジット・Drive ID `1A1F0y8TnGiHKnVKrLBdqRFPUcbvkK4oj` にて AI プラスチック光沢ゼロの実物クレイ質感・指紋・葉脈・石孔を再現 → `.claude/skills/flow-base/SKILL.md` へ昇格済み）
- **Source**: nanobanana.org / Google Nano Banana Guide（2025–2026）
- **Concrete Recipe**: `matte polymer clay texture with subtle tactile fingerprints, fine tool scuffs, risograph paper grain, no glossy plastic finish, no airbrush smoothness` のように微細な物理的不完全さを明示。
- **Expected Impact**: AI特有のツルツル光沢を除去し、商業エディトリアル／クレイ品質に引き上げ。
- **Low-Cost Test**: 検証完了（0クレジット）。

#### 2-2. Multi-Image Style Anchor（1枚目を「線幅・紙質・配色専用アンカー」に役割固定）
- **Status**: `CANDIDATE`
- **Source**: openart.ai / nanobanana.io（2025–2026）
- **Concrete Recipe**: 連作イラスト生成時に基準1枚目を毎回添付し `Using image 1 as the strict style reference ONLY for uniform line weight, paper grain, and 3-color palette. Do not copy pose or layout.` と明示。
- **Expected Impact**: CM内の複数イラストで線幅・質感・配色が統一。
- **Low-Cost Test**: `Nano Banana 2.1`（0クレジット）で3シーン連続生成して比較。

### 3. キャラ維持（Character Consistency）

#### 3-1. Ingredients 3枠の役割分離 ＋ Frames-to-Video 最終フレーム連鎖
- **Status**: `CANDIDATE`
- **Source**: veo3ai.io / Google Flow Blog（2025–2026）
- **Concrete Recipe**: Ingredients 3枠を「1=3面図キャラシート / 2=商品・小道具単体 / 3=背景・照明アンカー」に分離投入＋外見トークン完全反復＋前カット終盤の良フレームを「フレームを保存」して次カット Start Frame に連鎖。
- **Expected Impact**: 人物＋商品＋照明を3要素同時ロックしカット間ジャンプを防止。
- **Low-Cost Test**: `Omni 1.2 Flash` `360p`（6クレジット）で3枠同時投入テスト。

### 4. カメラワーク（Camera Work）

#### 4-1. 物理剛性ロック（Rigid Geometry Lock）による Whip Pan / Extreme Macro / Dolly Zoom のワープ防止
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-08 実機検証済み：`Omni 1.2 Flash` `360p` 6クレジット・Drive ID `1fmdT19DL8vRoO9UO885Rs2rC0O6sMiHx` にて極マクロ液滴落下＋高速ホイップパン着地後のガラス瓶形状・石質感が歪みゼロで維持 → `.claude/skills/flow-camerawork/SKILL.md` へ昇格済み）
- **Source**: veed.io / kenerateai.com（2025–2026）
- **Concrete Recipe**: 高速・特殊カメラ時に「被写体は静止・カメラのみ移動」の主語分離と `rigid geometry, no morphing, no texture sliding, zero background warping` を付与。
- **Expected Impact**: ホイップパン繋ぎ・商品マクロ・ドリーズームの破綻率を低減。
- **Low-Cost Test**: 検証完了（6クレジット）。

### 5. カットワーク（Cut Work & Pacing）

#### 5-1. Remotion `<Sequence>` オフセットによる決定論的 J-Cut（`cutFrame - 12`）＆ 0–2秒フック定型化
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-08 `BeautyPortfolio_45s.mp4` R3 で検証済み → `flow-to-remotion/SKILL.md` へ昇格済み。審査官1: 91 PASS / 審査官3: 90 PASS）
- **Source**: Remotion Docs / note.com Short-Form Workflow（2025–2026）
- **Concrete Recipe**: 60fps で次シーンの `<Audio>` のみ映像より 8〜12f 先行させる J-Cut と、前後シーンを 14〜18f 重ねるオーバーラップ `clip-path` ワイプ（内部 `<Sequence>` も同じオーバーラップ尺まで延長）を併用する。
- **Expected Impact**: カット繋ぎのブツ切り感と単色フラッシュを完全解消。
- **Low-Cost Test**: **0クレジット**（検証完了）。

#### 5-2. BPM 数式（`60 * fps / BPM`）＋3フレームアタック付きビート同期カット
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-08 `BeautyPortfolio_45s.mp4` R3 で検証済み → `flow-to-remotion/SKILL.md` へ昇格済み。審査官3: 90 PASS）
- **Source**: medium.com / crepal.ai（2025–2026）
- **Concrete Recipe**: `beatInterval = (60 * fps) / BPM` で厳密な拍倍数（126 BPM なら 2拍=57f / 3拍=86f）にカット長を量子化し、スケールパルスには3フレームのアタックランプを付けて1fスナップを防止。
- **Expected Impact**: 音楽の拍にフレーム精度で吸い付く 60fps 緩急コントロール。
- **Low-Cost Test**: **0クレジット**（検証完了）。

### 6. イントネーション（Japanese Intonation & Lip-Sync）

#### 6-1. AivisSpeech / VOICEVOX ローカル API（AquesTalk風記法・モーラ `pitch` 補正）CLI 自動化
- **Status**: `CANDIDATE`
- **Source**: Aivis Project GitHub / cloudsmith.co.jp（2025–2026）
- **Concrete Recipe**: `/audio_query` に AquesTalk風記法（`'`＝アクセント核、`_`＝無声化、`／`＝句区切り）または JSON `accent_phrases[].moras[].pitch` 補正を通して `/synthesis` を自動生成。
- **Expected Impact**: 固有名詞・複合語のピッチアクセント崩れをコード資産として再現制御。
- **Low-Cost Test**: **0クレジット**（ローカル実行）。

#### 6-2. OSS リップシンク用途別選定（商用高精細＝`LatentSync` vs 高速試作＝`MuseTalk`）
- **Status**: `CANDIDATE`
- **Source**: MuseTalk GitHub / ltx.io（2025–2026）
- **Concrete Recipe**: クローズアップ商用CMは `LatentSync`（512×512拡散モデル）、高速大量試作は `MuseTalk`（30fps+）と使い分け（要GPU環境）。
- **Expected Impact**: 音声確定後の口パク合成ツール選定が迷わなくなる。
- **Low-Cost Test**: GPU環境（ローカル/Colab）で比較検証。

### 7. それ以外（Other High-Impact）

#### 7-1. Remotion 60fps 高速化＆音ズレ撲滅（`<OffthreadVideo>` オプション＋48kHz CBR統一＋宣言的 `interpolate` ダッキング）
- **Status**: `VERIFIED_EFFECTIVE`（2026-12-08 `BeautyPortfolio_45s.mp4` R3 で検証済み → `flow-to-remotion/SKILL.md` へ昇格済み。48kHz AAC・音割れゼロ max `-1.4 dB`・審査官1: 91 PASS）
- **Source**: Remotion Performance Docs / skills.rest（2025–2026）
- **Concrete Recipe**: `<OffthreadVideo transparent={false} toneMapped={false} />` 明示、全音声を **48kHz CBR** に統一、VO・実発話区間の前後と重なり末尾（10fフェードアウト）を `interpolate()` で厳密フレーム同期ダッキング。
- **Expected Impact**: 60fps 書き出し安定化・長尺音ズレ防止・聴きやすいダッキングを同時実現。
- **Low-Cost Test**: **0クレジット**（検証完了）。

#### 7-2. Google Flow「Nano Banana 2 Lite ラフ量産 → Pro 最終キーフレーム昇格」2段階選別
- **Status**: `CANDIDATE`
- **Source**: codigital.co.jp / note.com（2026）
- **Concrete Recipe**: 0クレジットの静止画段階で `Nano Banana 2 Lite`（低遅延）で構図案を量産し、採用案のみ `Nano Banana Pro`（高思考）で最終キーフレーム化して動画生成へ渡す。
- **Expected Impact**: 動画生成（クレジット消費）のリテイク回数を最小化。
- **Low-Cost Test**: **0クレジット**（次案件の静止画案出しで検証）。
