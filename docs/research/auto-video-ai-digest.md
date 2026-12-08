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

## 2026-12-08 リサーチバッチ（09:00 追加・ギャップ補完 5件）

### 2. イラスト生成 / 美容・商材マクロ表現

#### 2-3. 脱「AIプラスチック肌」物理トークン設計（Micro-Relief & Subsurface Scattering）
- **Status**: `CANDIDATE`
- **Source**: note.com / rocketoolz.com（2025–2026）
- **Concrete Recipe**: `flawless` 等を廃し `natural human skin texture, visible microscopic pores, subtle vellus hair (peach fuzz), realistic epidermal micro-relief, subsurface scattering, soft side-diffused studio lighting, zero plastic skin smoothing, no airbrushed, no waxy texture` を明示。
- **Expected Impact**: 美容CMの蝋人形・プラスチック肌を排除し、100mmマクロ級の素肌ツヤを再現。
- **Low-Cost Test**: **0クレジット**（`Nano Banana 2.1` 比較）。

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

#### 6-3. 英語ディレクション分離＋Delivery対極タグ（Whisper vs Energetic）＋`(no subtitles)` 強制ガード
- **Status**: `CANDIDATE`
- **Source**: veo3ai.io / mj-lab.com / genai-ai.co.jp（2025–2026）
- **Concrete Recipe**: 映像・発話ディレクションは英語、セリフのみ短い日本語1文に分離し、`Delivery: subdued breathy whisper, slow deliberate pace, intimate close-mic texture...`（ラグジュアリー）または `Delivery: high-energy upbeat tone, rapid-fire punchy cadence...`（フック）を指定。末尾に `(no subtitles)` を必須付与。
- **Expected Impact**: 日本語イントネーション平坦化回避＋焼き込み字幕ハルシネーション防止。
- **Low-Cost Test**: **6クレジット**（`Omni 1.2 Flash` `360p`）。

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
