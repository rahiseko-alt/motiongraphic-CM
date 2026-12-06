# 引き継ぎメモ

セッションをまたいで作業を再開するための記録。**新しいものを一番上に足す。**

- 1件の区切りは行頭の `## `。書式は `docs/agents/flow-map.md` の「引き継ぎメモ」に従う。
- 保存の上限と、会話開始時に読み込む件数は `.claude/hooks/session-start.sh` が持つ。
- 追記したら `sh .claude/hooks/handover-trim.sh` を実行して件数を整える。

---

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

## 2026-12-06 動画・CM制作の9スキル分岐フローを整備

**決めたこと**

- 調査レポート2本（リップシンク＆カメラワーク）とプレイブックを、単一の手順書ではなく入口診断・共通土台・用途別分岐・共通出口の全9スキル（`flow-start` / `flow-plan` / `flow-base` / `flow-lipsync` / `flow-camerawork` / `flow-broll` / `flow-motiongraphic` / `flow-audio` / `flow-to-remotion`）へ分割し、`AGENTS.md` に登録した
- `flow-start` は「新規制作か・途中修正/閃きか」を最初に診断し、修正や構成変更のたびに①へ戻らず該当スキルへ直接ジャンプできる設計にした
- `flow-audio`（BGM・外部音声）と `flow-motiongraphic`（Remotion モーショングラフィックス）は案件に応じてスキップ可能な任意工程として組み込んだ

**次にやること**

- 実案件またはテストカットで `/flow-start` から一通り回して実戦確認し、`Omni 1.2 Flash` の日本語最大文字数上限（6秒/8秒）を実測して `flow-lipsync` に追記する
- 自己紹介動画 v6（`jikoshokai_warm_v6_shorts.mp4`）と Flow Music 試作 BGM 候補の確認後、採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` で差し替え・音ハメ再解析・再書き出しを行う
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `Omni 1.2 Flash` の日本語最大文字数上限（6秒/8秒ごとの定量基準）は未実測
- 新規作成した9スキルは実案件での通しテストがまだ未実施
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-06 Google Flow実地検証とRemotion分業プレイブックの標準化

**決めたこと**

- Google Flow 最新 UI（`Omni 1.2 Flash` / `Veo 3.1 - Lite` / `Nano Banana 2.1`、12月7日で `Omni 1.1 Flash`・`Veo 3.1 Fast/Quality` 提供終了）と YouTube 5本の実務手法を調査・実地検証（6クレジット消費）し、`docs/google-flow-playbook.md` と `docs/research/google-flow-youtube-report.md` としてリポジトリに保存した
- `Omni 1.2 Flash` 日本語リップシンク＆テキスト指示カメラワークについて、YouTube（2026年7月以降）と X・公式の調査レポートを要約なしで `docs/research/google-flow-lipsync-camerawork.md` と `docs/research/google-flow-lipsync-camerawork-x.md` に保管し、`docs/google-flow-playbook.md` へ統合した
- `AGENTS.md` に毎回 `docs/google-flow-playbook.md` と `docs/studio-workflow.md` を読み込むルールを追加した
- Google Flow は「4〜8秒の素材クリップ・人物リップシンク（`Omni 1.2 Flash`）」のみに徹し、文字・テロップ、カット割り・繋ぎ・長尺化、アフレコ・BGM合成はすべて Remotion 側で行う分業ルールを固定した

**次にやること**

- 保管済みの調査レポート 2 本（`docs/research/google-flow-lipsync-camerawork.md` と `docs/research/google-flow-lipsync-camerawork-x.md`）を要約せずに読み込んだ上で、現場でそのまま回せる具体的な「手順書」に落とし込む
- 自己紹介動画 v6（`jikoshokai_warm_v6_shorts.mp4`）と Flow Music 試作 BGM 候補の確認後、採用 BGM が決まれば差し替え・音ハメ再解析・再書き出しを行う
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `Omni 1.2 Flash` の日本語最大文字数上限（6秒/8秒ごとの定量基準）は未確認（手順化・実戦テストで記録予定）
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

