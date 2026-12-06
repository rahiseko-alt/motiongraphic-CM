# 引き継ぎメモ

セッションをまたいで作業を再開するための記録。**新しいものを一番上に足す。**

- 1件の区切りは行頭の `## `。書式は `docs/agents/flow-map.md` の「引き継ぎメモ」に従う。
- 保存の上限と、会話開始時に読み込む件数は `.claude/hooks/session-start.sh` が持つ。
- 追記したら `sh .claude/hooks/handover-trim.sh` を実行して件数を整える。

---

## 2026-12-06 日本語イントネーション自然化プロトコル＆OSS調査を flow-lipsync / flow-audio へ統合

**決めたこと**

- 30秒ショート動画で判明した日本語イントネーション崩れの原因（全部ひらがなによる形態素・ピッチアクセント辞書喪失、長文詰め込み、英語プロンプトとの混在、標準語アンカー・外国語なまり禁止の欠如）と対策を調査し、`docs/research/japanese-intonation-oss-guide.md` に整理した
- `.claude/skills/flow-lipsync/SKILL.md` を刷新し、Google Flow で有効な「`[Visual]` / `[Audio / Dialogue]` 分離」「10〜20文字・通常漢字＋難読語のみひらがな＋文節スペース」「`native Tokyo standard pitch accent (標準語)`」「`no foreign accent / no robotic flat intonation`」テンプレートを標準化した
- 商用・妥協ゼロ水準の代替手段として、日本語ピッチアクセント特化 OSS TTS（`AivisSpeech`・`Style-Bert-VITS2`・`VOICEVOX`）＋ OSS リップシンク（`LatentSync`・`MuseTalk`）のハイブリッド構成を `flow-lipsync` と `flow-audio` に組み込んだ

**次にやること**

- 新テンプレート（通常漢字＋文節スペース＋標準語ピッチアクセント指定）で Google Flow のリップシンク1本を再テストして改善度を確認するか、`AivisSpeech`＋`LatentSync` / `MuseTalk` のローカル導入へ進むか決める
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` で反映・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- 新テンプレート適用後の Google Flow 日本語イントネーション改善度は未実測
- `AivisSpeech` / `LatentSync` / `MuseTalk` はローカル環境へ未導入（必要時に導入）
- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-06 Motion Awards 2025 再現（Photons in Time 10秒）＆3世界リップシンク統合30秒ショート完成

**決めたこと**

- The Motion Awards 2025 受賞3作品（*Photons in Time*・*Nike Air Max Dn8*・*In The Arena: Serena Williams*）を実ブラウザでフレーム確認し、AI臭9項目を一切排除した再現作2本を `projects/2026-12-flow-practice/` に追加・書き出した
  - `Scene05PhotonsTribute.tsx`（`exports/05_photons_in_time_repro.mp4`・1920×1080・60fps・10秒・0クレジット）：1960年代方眼紙・12fps黒板ダスト・乗算RGBカラーゲル回転シャッターブラー・ウルトラマリン円グリッド・色収差タイポ・合成アナログ光学SE
  - `Scene06Short30s.tsx`（`exports/06_all_in_one_30s_short.mp4`・1080×1920・60fps・30秒）：Google Flow（`Omni 1.2 Flash` `360p` 計12クレジット・無料720p保存）でアニメ少女と3Dクレイキャラの日本語リップシンク2本を追加生成し、実写・アニメ・3Dクレイの全3世界リップシンク＋*Photons in Time* 光学導入/締め＋*In The Arena* 3分割縦スプリット＋発話ダッキング付きアナログSEを1本に統合した

**次にやること**

- 完成した2本（`05_photons_in_time_repro.mp4` と `06_all_in_one_30s_short.mp4`）を確認し、実案件や本番画質（`720p`）展開、BGM差し替え等の方針を決める
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` で反映・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- `Omni 1.2 Flash` の8秒上限および30文字超での破綻境界は未実測
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-06 「AI臭さ（AIスロップ）」禁止・消去ルールを全量保管し制作スキルへ統合

**決めたこと**

- 動画生成AI（10項目）および Remotion・UI・スライド系（9項目）の「AI臭さ（AIスロップ）」対策レポートを要約せず `docs/research/anti-ai-slop-guide.md` に全量保管し、`AGENTS.md` に登録した
- 生成前禁止ルールを `flow-base`、UI/デザイン9大禁止項目（角丸カード・偽ピルバッジ・無意味な小英語ラベル・飾り線・末尾ピリオド/コロン・紫青ネオン発光・3カラムアイコン丸囲み・一律フェードイン・抽象バズワード）を `flow-motiongraphic`、生成後の修正順（①音の間→②テロップ→③図解/映像・中間2〜3秒切り出し・質感/音響仕上げ）を `flow-to-remotion` に組み込んだ

**次にやること**

- 今回試作した4本（`projects/2026-12-flow-practice/`）に残っているAI臭要素（左上ピルバッジ・小さな英語ラベル・装飾線・末尾ピリオド等）を新ルールに沿って削るか、次の本番案件から新ルールで制作するか決める
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` で反映・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `projects/2026-12-flow-practice/` の試作4本には、新ルール適用前に作ったピルバッジや英語サブタイトル等が残っている
- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- `Omni 1.2 Flash` の8秒上限および30文字超での破綻境界は未実測
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-06 motiongraphic-CM-update・Motion-Agent を元のリポへ統合＋文字MGをプロ水準へ刷新

**決めたこと**

- 派生リポジトリ2本（`rahiseko-alt/motiongraphic-CM-update` の `main` と、`rahiseko-alt/Motion-Agent` の `claude/kind-galileo-4iws9n`）を元のリポジトリ `rahiseko-alt/motiongraphic-CM` の `main` へすべて統合した
  - `motiongraphic-CM-update` から: `projects/2026-12-mei-jikoshokai/` の5幕29秒CM版・カード廃止キネティックMG・8種テロップカタログ・11サービス一覧・クラフトモンタージュを取り込み済み（`exports/MeiJikoshokai-Full.mp4` はローカルに残しつつ Git 管理外を維持）
  - `Motion-Agent` から: `tools/motion.py`・`config/engines.json`・`docs/WORKFLOW.md`・`.claude/skills/motion-agent/`・`examples/`・`jobs/vern-cm-15s/`・`jobs/vern-cm-jp/` を取り込み、`AGENTS.md` と `.gitignore` に統合した
- 4本目の文字主役モーショングラフィックス（`projects/2026-12-flow-practice/scenes/Scene04MotionGraphic.tsx`）をカード廃止・白黒/差し色反転・マッチカット・3Dパース・SVG軌跡・ラピッドカット構成へ全面刷新して再書き出しし、`.claude/skills/flow-motiongraphic/SKILL.md` にも脱パワポ基準を明文化した

**次にやること**

- 作り直した `projects/2026-12-flow-practice/exports/04_text_motiongraphic.mp4` と統合後の `projects/2026-12-mei-jikoshokai/`（および `jobs/vern-cm-jp/` 等の Motion Agent 資産）を確認し、次に着手する本格制作・改善案件を選ぶ
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` で反映・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- `Omni 1.2 Flash` の8秒上限および30文字超での破綻境界は未実測
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-06 動画4本の実戦確認（実写・アニメ・3Dクレイ・文字MG）と6秒リップシンク実測

**決めたこと**

- 新設の9スキル分岐フローを使い、`projects/2026-12-flow-practice/` にて4タイプ（①実写風日本語リップシンク、②添付アニメ少女イラスト×ゆっくり引き、③添付3Dクレイキャラ×寄り＆回り込み、④0クレジット文字主役モーショングラフィックス）を 1080×1920・60fps で一通り試作・書き出しした
- Google Flow 側の消費は `Nano Banana 2.1`（0クレジット）＋ `Omni 1.2 Flash` `360p` 試作×3本（計18クレジット）で抑え、すべて無料の `720p アップスケール済み` で保存できることを確認した
- `Omni 1.2 Flash`（6秒）で日本語27文字（句読点込み30文字）が前1.15秒・後0.40秒の余白付きで収まることを実測し、`.claude/skills/flow-lipsync/SKILL.md` に追記した

**次にやること**

- 書き出した4本の動画を確認し、本番品質（`720p` 再生成）へ上げるカットや演出調整があれば `/flow-start` の途中修正ルートから反映する
- 自己紹介動画 v6（`jikoshokai_warm_v6_shorts.mp4`）と Flow Music 試作 BGM 候補の確認後、採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` で差し替え・音ハメ再解析・再書き出しを行う
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `Omni 1.2 Flash` の8秒上限および30文字超での破綻境界は未実測
- Google Flow 上のファイルアップロードはブラウザ自動操作で保護ブロックがかかるため、外部画像を持ち込むときだけ手動アップロードが必要
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

