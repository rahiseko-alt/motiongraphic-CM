# 日本語イントネーション自然化ガイド（Google Flow プロンプト設計 ＋ 日本語OSS TTS・リップシンク）

**調査日**: 2026-12-06（2025〜2026年の実務検証・OSS動向ベース）
**反映先**: `.claude/skills/flow-lipsync/SKILL.md` / `.claude/skills/flow-audio/SKILL.md`

---

## 1. なぜ Google Flow（`Omni 1.2 Flash` / `Veo 3.1`）で日本語イントネーションが崩れるのか

1. **英語圏ベース学習による高低アクセント（ピッチアクセント）の弱さ**: 強弱アクセントの英語と異なり、日本語は「橋／箸」「雨／飴」のように高低で意味と自然さが決まるため、平板化・ロボット調・英語なまりが混ざりやすい。
2. **「全部ひらがな」による形態素・アクセント核の喪失**: すべてをひらがなで繋げて書く（例: `えのなかのせかいも`）と、単語境界と本来のアクセント辞書知識が引き出せず、かえって不自然なイントネーションになる。
3. **1クリップに詰め込みすぎ**: 6秒枠に25〜30文字を詰め込むと、時間内に収まっても後半が早口・平板・息継ぎ不自然になりやすい。
4. **映像指示と発話指示の混在**: 1段落にカメラ・表情・セリフを混ぜると、モデルが音声の抑揚指定を落としやすい。

---

## 2. Google Flow で有効な「自然な日本語イントネーション」プロンプト規則（6原則）

1. **セリフは1クリップ「10〜20文字（1文・1息）」に絞る**
   - 6秒クリップでも、イントネーション品質を最優先するなら 10〜20文字（最大25文字）に抑え、前後に自然な間を残す。
2. **「通常漢字 ＋ 難読語のみひらがな/カタカナ ＋ 文節スペース」**
   - よくある単語は **正しい漢字のまま** 書いて単語認識とピッチアクセント辞書を引かせる。
   - 誤読しやすい固有名詞・同音異義語・専門語だけひらがな／カタカナに開く（例: `神戸` → `こうべ`）。
   - 文節の切れ目に **読点（、）＋半角スペース** を入れ、息継ぎと区切りを明示する（例: `「絵の中の、 世界も、 声で生きてくるよ。」`）。
3. **標準語ピッチアクセントの明示アンカー**
   - 必ず `native Tokyo standard Japanese pitch accent (標準語)` と話者の感情・ペース（例: `warm, lively, unhurried, clear articulation`）を明記する。
4. **外国語なまり・平板化のネガティブ指定**
   - `No foreign accent, no English-influenced cadence, no robotic flat intonation, no strange hums.` を必ず入れる。
5. **`[Visual]` と `[Audio / Dialogue]` をブロック分離する**
   - 映像の動き（表情・口の動き・カメラ）と、発話（声質・アクセント・セリフ）を別セクションに分けて記述する。
6. **リップシンク同期の明示**
   - `Natural Japanese vocalization with realistic lip movements strictly synchronized to the spoken dialogue.` を添える。

### Google Flow 用・日本語イントネーション最適化テンプレート（コピペ用）

```text
[Visual]
In a single continuous shot, [被写体: 例 a young Japanese woman in a white linen shirt from the reference image] in [場所: 例 a bright minimal studio].
Medium close-up at eye level, locked subtle camera, soft natural light, gentle eye contact and minimal head movement, natural mouth articulation.

[Audio / Dialogue]
The speaker speaks fluent native Japanese with a natural Tokyo standard pitch accent (標準語), [感情・トーン: 例 warm, friendly, lively, unhurried] intonation and clear articulation.
Dialogue: 「[10〜20文字・通常漢字ベース・難読語のみひらがな・文節に読点と半角スペース]」
Quiet [環境: studio / outdoor breeze] ambience only.
No background music, no foreign accent, no robotic flat intonation, no strange hums, no scene cuts, no on-screen text.
Realistic human voice audio strictly synchronized with lip-movement.
```

---

## 3. 商用・妥協ゼロ水準の OSS 構成（日本語OSS TTS ＋ OSS リップシンク）

Google Flow 単体の発話に少しでも違和感が残る場合は、**「映像は Google Flow（無音/環境音のみ）」「音声は日本語特化 OSS TTS」「口パク同期は OSS リップシンク」** の分業パイプラインに切り替えるのが 2025〜2026年の実務最適解。

### A. 日本語イントネーション特化 OSS TTS 比較

| OSS 名 | 日本語イントネーション精度 | 強み・実務上の決め手 | 向いている場面 |
| --- | --- | --- | --- |
| **AivisSpeech** | **最高峰（手動補正可）** | Style-Bert-VITS2 系譜の高自然度 ＋ **VOICEVOX 互換 UI/API**。固有名詞や崩れた語だけ **モーラ単位でピッチアクセントを手動修正** できる | **商用CM・クライアント案件の第一候補**（イントネーションを100%人間品質に追い込める） |
| **Style-Bert-VITS2** | **最高峰** | 日本語 BERT による文脈理解でアクセント・抑揚が極めて自然。感情スライダー（Happy/Sad 等）対応、ローカル API/GUI 完備 | ナレーション・キャラ芝居・感情豊かなセリフ生成 |
| **VOICEVOX** | 標準（手動補正可） | 動作が非常に軽く、モーラ単位のアクセント編集 UI と安定したローカル HTTP API、豊富な商用利用可キャラ | 軽量・高速な量産、スクリプト自動化 |
| **Fish Speech (v1.5+)** | 高（設定依存） | 数秒の音声からゼロショット声質クローン・多言語対応。ただし日本語ピッチアクセントは Style-Bert-VITS2 / AivisSpeech より揺れやすい | 特定人物の声質クローン・多言語展開 |

### B. 音声差し替え用 OSS リップシンク比較（日本語音声対応）

両モデルとも内部で Whisper 等の音響特徴を使うため **言語非依存で日本語音声（AivisSpeech / Style-Bert-VITS2 / 肉声）をそのまま口パク同期可能**。

| OSS 名 | 方式 | 強み | 注意点・要件 |
| --- | --- | --- | --- |
| **LatentSync (v1.5 / v1.6)** | Audio-Conditioned 潜在拡散モデル | **最高画質・時間的一貫性**（v1.6 は 512×512 対応）。肌質感・ディテール保持が強く、吹き替え・SNS本番動画向け | 拡散モデルのため処理時間は長め、VRAM 6〜8GB+（v1.6 はさらに要求） |
| **MuseTalk (Tencent Lyra Lab)** | 潜在空間インペインティング（1ステップ） | **30fps+ 超高速処理・MIT ライセンス**（商用利用しやすい） | 顔パッチ基本 256×256 周辺のため超ドアップ時は質感低下に注意 |

### C. 推奨ハイブリッド手順（Flow × OSS TTS × OSS リップシンク × Remotion）

1. **音声を先に確定する**: `AivisSpeech`（または `Style-Bert-VITS2`）でセリフを生成し、違和感がある文節のピッチアクセントを手動修正して `voice_sceneXX.wav` を書き出す。
2. **映像を生成する**: Google Flow（`Omni 1.2 Flash`）で人物の自然な表情・目線・環境映像を生成する（仮セリフまたは無音・微表情）。
3. **口元を差し替え同期する**: `LatentSync`（画質優先）または `MuseTalk`（速度優先）へ動画＋`voice_sceneXX.wav` を渡してリップシンク動画を出力する。
4. **仕上げ**: Remotion（`flow-to-remotion`）で 60fps 統合・テロップ・BGM ダッキングして書き出す。
