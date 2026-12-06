**Google Flow（Omni 1.2 Flash）実務運用知見調査レポート**  
（X投稿・公式関連情報を中心に、2026年7月以降の情報を基に整理。調査日時点の公開知見に基づく）

調査範囲はユーザー指定の要望書に厳格に従い、基本操作・料金一般論・旧モデル固有ノウハウ・Remotion代替領域・他社比較・一般ニュースは除外。一次情報（@FlowbyGoogle公式投稿・公式7実例解説）と実務検証記事・Xユーザー投稿を区別して記載。日本語リップシンクの定量基準（モーラ数上限など）は公式・主要検証で明示的な数値公開が少なく、未検証部分は「推測/未確認」と明記。

---

# 1. テーマA：日本語リップシンク実践レシピ（Omni 1.2 Flash）

## 1.1 尺別の文字数・発話速度ルール表（目安）

| 尺 | 推奨発話量の目安 | 注意点・根拠 | 再現条件 |
|----|------------------|--------------|----------|
| 6秒 | 日本語でおおむね15〜25文字程度（短文1〜2文）。早口を避け、余白を残す | 長いセリフは後半で口元崩壊しやすいとの実務指摘あり。公式Single-Take Dialogue例は英語の中程度長さで成功例を示すが、日本語特有の定量は未公開 | フレームモードまたは素材（Ingredients）モード。単一連続ショット指定。声はモデル生成（外部音声入力は非対応とのユーザー報告あり） |
| 8秒 | 20〜35文字程度。1文をゆっくり区切る | 15秒まで可能だが、実務では10秒以内から始めて延長する方が安定との検証（note記事） | 同上。会話編集で後から微調整可能 |

**出典・根拠**：
- 公式7実例（@FlowbyGoogle 2026-11-23前後の解説を基にしたnote検証記事）：長い独白は15秒ワンカットで可能だが、実務では短い方が安全。
- learnprompt.org（2026-12確認）：英語は十分対応、他言語はバラつきあり。タイムコードや「In a single continuous shot」を推奨。
- Xユーザー投稿：日本語ナレーションは外部TTS（Gemini TTSなど）＋後付けが現実的な場合も。リップシンク精度は改善されたが完璧ではないとの声あり。

**未確認**：日本語特有のモーラ数／文節数の公式上限。推測として「自然な会話速度で余白を残す」程度。

## 1.2 そのまま使えるプロンプトテンプレート（成功例 / 失敗しやすいNG例）

**基本テンプレート（英語ベースが安定しやすい。日本語併記可）**  
```
In a single continuous shot, [被写体の詳細：年齢・服装・表情]. Waist-up or medium close-up view at eye level, locked or subtle camera. Soft natural light.
The person says: "[日本語セリフ全文を引用符で]"
The voice is [warm / clear / natural / unhurried]. Quiet room or environment sound only. No background music, no scene cuts, no on-screen text.
Preserve exact facial features, lip movements synchronized to the dialogue.
```

**成功例（店舗紹介想定）**  
```
In a single continuous shot, a 40-year-old Japanese bakery owner in a white apron stands behind a wooden counter. Medium close-up at eye level, locked camera, soft window light.
The owner says: 「毎朝6時に焼いています。焼きたての香りが、この店の挨拶です」
The voice is warm, clear, and natural. Quiet bakery ambience. No background music, no scene cuts.
```

**失敗しやすいNG例と修正**  
- NG：セリフをプロンプト冒頭に長く羅列し、カメラや画角を後回し → 口パク崩壊や人物崩れ。  
  After：セリフは「The [person] says: "..."」の形で明示し、先に被写体・画角を固定。  
- NG：漢字多用の難読語＋句読点なし → 誤読・不自然アクセント。  
  After：ひらがな多め or 読みやすい表記。句読点「、」「。」で間を指示。括弧書き（「〜」と話す）は控えめに。  
- NG：感情指示を日本語のみで詳細に書く → 追従が弱い場合あり。  
  After：英語で「warm, natural, slight smile」など併記。スピードは「unhurried / natural pacing」。

**出典**：公式Single-Take Dialogue例の骨格を日本語店舗向けに置き換えた検証（note）、learnprompt.orgのDialogueテンプレート。

**声質・トーン指示**：英語の方が安定との傾向（公式ガイド・検証）。日本語のみでも動作するがバラつき大。無音の間・息継ぎは「natural pauses, subtle breaths」を英語で追加。

## 1.3 画角・参照画像・制約条件チェックリスト

**安定しやすい条件**：
- カメラ距離：クローズアップ〜バストアップ / ミディアム（顔と上半身）。正面〜やや斜め正面。
- 顔の向き：正面寄り。首振りは最小限。
- 参照：Ingredientsモードで顔・服装の参照画像を使用（最大数はAPI/Flow設定によるが、人物1人あたり複数可）。
- 制約：「locked camera」「preserve exact facial features」「accurate natural lip-sync」「single continuous shot」。

**NG条件（破綻しやすい）**：
- 激しい首振り、横顔強調、極端な引きの画角、複数人同時発話（1.2で改善されたが精度低下報告あり）。
- 高速動き＋長セリフの組み合わせ。
- 外部音声ファイル直接入力（ユーザー報告で非対応寄り）。

**リカバリー**：
- 音声は良いが口元ズレ：会話編集で「adjust lip movements to match the dialogue more accurately, keep everything else identical」など。範囲は限定的。
- イントネーション不自然：セリフ表記をひらがな寄りに直して再生成、または作り直し境界（大幅な口元崩れは再生成推奨）。
- 公式：会話での精密編集（照明・カメラ・細部）が強化。内容を保ちつつ一部だけ変更可能。

**根拠**：公式改善点（自然な発話とリップシンク向上、複数話者対応）、X/YouTube検証（一貫性・表情改善）、note実例。

---

# 2. テーマB：テキスト指示によるカメラワーク・別アングル生成レシピ

## 2.1 カメラワーク別の標準プロンプト対応表

英語フレーズが安定（公式・DeepMindガイド傾向）。速度制御は「slow, subtle, steady」「at a slow, steady speed」を必ず添える。

| 動作名 | 英語標準フレーズ | 安定させるコツ | NG例 |
|--------|------------------|----------------|------|
| 寄り（Push-in / Dolly in） | slow steady push-in / dolly in toward the subject | 「starts medium, ends close-up」「subject remains still」 | 高速ズーム alone |
| 引き（Pull out） | slow steady pull-out / dolly out | 終点を明示 | 急激な引き |
| 横移動（Truck / Pan） | camera trucks left/right at walking speed / slow lateral pan | 被写体との距離を保つ | 複数方向混ぜ |
| 回り込み（Orbit / Arc） | slow orbit around the subject / arc shot | 「keep subject centered」「subtle」 | 高速360度 |
| 俯瞰/煽り | high angle looking down / low angle looking up | 角度を数値で（10-15 degrees） | 極端な歪み指示 |

**テンプレート例（寄り）**：  
```
In a single continuous shot, [subject]. The camera starts in a medium shot and moves straight forward at a slow, steady speed, stopping in a close-up. Subject does not move. Soft light. No cuts.
```

**出典**：公式Camera Angle Modification実例、learnprompt.orgのCinematic Camera Motionテンプレート、@FlowbyGoogle投稿。

## 2.2 既存素材（Ingredient）からの別アングル展開テンプレート

```
Keep everything in the input video / reference identical: subject appearance, clothing, pose, lighting, background, expression. Change only the camera angle/movement to [desired: over-the-shoulder / wide shot / macro close-up on product]. Slow, subtle, steady. Single continuous shot. Preserve all details.
```

**成功パターン**：  
- 「変えるのはカメラの動きだけ」「すべて同一に保つ」を最初に宣言。  
- 肩越し： “from behind the shoulder, soft foreground blur on head and shoulder”。  
- 商品アップ：マクロ指定＋形・ロゴ保持を強調。

**NG指示**：一度に2つ以上の大きな移動を混ぜる、被写体位置と矛盾するアングル、保つ指示なし。

**公式例（カメラ変更）**：入力動画のすべてを同一に保ち、変えるのはカメラだけ。10〜15度傾いた途切れないドローンショット、肩越しなど。

## 2.3 Omni 1.2 Flash vs Veo 3.1 - Lite のカメラワーク適性比較

| 観点 | Omni 1.2 Flash | Veo 3.1 - Lite |
|------|----------------|----------------|
| 指示追従性（テキストカメラワーク） | 高い（会話編集で後からカメラだけ変更可能、複雑軌道対応強化） | 中程度（精密指示が必要との傾向。尺固定4/6/8秒） |
| 破綻の少なさ | シーン一貫性向上、ジャンプカット減 | 背景・インサート向きの場合あり。Ingredientsは8秒限定 |
| 向き | 人物リップシンク＋カメラ微調整、別アングル展開 | 単純背景動き・低クレジット試作（5クレジット程度の言及あり） |
| 不向き | 超高速複雑な複合動き | 長尺・精密会話編集 |

**根拠**：公式1.2改善点（カメラ制御強化、会話編集）、Flowモデル状況（2026-12時点でLite残存、他のVeo系終了予定）、検証記事。クレジット消費最小化の観点では360p試作→確定後720p推奨。

---

# 3. 未確認事項・根拠の明記

- **一次情報**：@FlowbyGoogle公式投稿（2026-11〜12のOmni 1.2解説・カメラ/モーション転送例）、公式7実例骨格。  
- **検証記事**：note.com/clear0308（公式7実例の日本語置き換え、2026-11-25）、learnprompt.org（Dialogue & Cameraテンプレート、2026-12更新）。  
- **X投稿**：ユーザーのリップシンク成功例（英語中心の詳細プロンプト）、日本語ナレーションは外部TTS併用報告、カメラコマンド系の共有。  
- **推測/未検証**：日本語の厳密な文字数・モーラ上限、句読点の最適効果の定量比較、漢字/ひらがなの誤読防止の体系的ルール。これらは個別検証が必要。公式は英語中心の記述が多く、他言語は「vary」と明記。  
- 再現性向上のため、360pで複数試作→会話編集で微調整→確定生成の流れが公式・検証で推奨。
