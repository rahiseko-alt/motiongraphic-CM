# 引き継ぎメモ・保管庫

handover.md の保存上限（5 件）を超えて押し出された古いメモを、消さずにここへ移す。
会話開始時には読み込まれない。過去の経緯を掘り返すときだけ開く。新しいものを一番上に来るよう足す。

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

## 2026-12-06 自己紹介動画v6（声・リップシンク対応）とFlow Music BGM試作

**決めたこと**

- 自己紹介動画の Scene02 女性動画を Google Flow（Veo 3.1 Fast）で日本語音声＋リップシンク付きに差し替え、発声タイミングに合わせたテロップ調整と Scene02 区間の BGM ダッキングを反映して v6 を書き出した（mp4 は Git 除外を維持）
- BGM 差し替え候補として Google Flow Music（Lyria 3.5・歌なし・約1分）で複数ジャンル（Nu-Disco・Organic Neo-Soul・ネオクラシック・フレンチジャズハウス・ボサノバ）を試作し、My Songs に保存した

**次にやること**

- v6 動画の声・テロップ・BGM バランスと Flow Music の試作 BGM 候補を確認し、採用する BGM が決まれば差し替え・音ハメ再解析・再書き出しを行う
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- クライアント側の契約同意・仮払い待ち
- Flow Music の音源はブラウザから手動でダウンロードする必要がある（自動操作での保存が途中で止まるため）
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-05 Remotion CM制作基盤と自己紹介動画v5を構築

**決めたこと**

- Google/Apple風モーショングラフィックスCM制作基盤として Remotion (`4.0.547`)・Tailwind v4・`remotion-dev/skills` 14種・Python `librosa` 音ハメ解析（`scripts/analyze-audio.py`）・60fpsスマホ最適化書き出し（`scripts/render-scene.mjs`）を導入した
- 複数作品の制作・保管ルールを `docs/studio-workflow.md` に定義し、`projects/<YYYY-MM>-<slug>/` 構成を採用した（書き出し済み `.mp4` は `.gitignore` で除外）
- サンプルCM `projects/2026-11-nova-os/` と、クラウドワークス案件向け暖色系ショート動画 `projects/2026-12-mei-jikoshokai/`（Google Flow生成動画＋テレビ風「バーン！」「キラーン」テロップ＋美容商品紹介エフェクト）を作成し、`jikoshokai_warm_v5_shorts.mp4` を書き出した

**次にやること**

- 恒平さんによる `jikoshokai_warm_v5_shorts.mp4` の確認（必要なら文言・演出を調整）
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- クライアント側の契約同意・仮払い待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-10-03 3社への自動振り分けを実装（#4〜#9）

**決めたこと**

- #4〜#9 を実装し、提出物 rahiseko-alt/MATT2#2 の枝に送った: 片づけ役（`.claude/hooks/template-cleanup.sh`）、
  ひな型専用フォルダ（`.template/`）、振り分け役と役割表（`.claude/router/`）、指揮の案内役（`/conduct`）、
  Windows 初回準備の手引き（`docs/setup-windows.md`）。検査は `sh tests/route.test.sh` と
  `sh tests/template-cleanup.test.sh`（直したときだけ流す）
- 2観点の点検で見つかった、Windows の改行でひな型自身が片づけられる不具合などを修正済み
- 実装役の道具は確認なしで作業する設定にした（Claude も Codex・Gemini と同じく、検査を流せるように）

**次にやること**

- （済）利用者の指示で #2 を本流へ取り込み、作業指示 #4〜#9 と計画書 #3 を閉じた
- 利用者の Windows パソコンで `docs/setup-windows.md` の初回準備を行い、役割表のモデル名を実際の名前に直す

**未解決の問題**

- 役割表の Codex・Gemini のモデル名と、各道具の失敗時の文言は未確認（初回準備で確かめる）
- `/conduct` はまだ一度も実地で通していない

## 2026-10-03 計画書を登録（3社への自動振り分けと人の確認3回）

**決めたこと**

- 計画書を GitHub の作業指示 rahiseko-alt/MATT2#3 として登録した（ready-for-agent）
- 自動検査の入口は「振り分け役」と「片づけ役」の2つだけ。検査は作ったとき・直したときに流すだけで、
  定期的に動くものはどこにも作らない

**次にやること**

- #3 は6件の作業指示に小分け済み（#4 片づけ役／#5 振り分け役の骨組み／#6 他社の道具と回送〔#5の後〕／
  #7 指揮の案内役〔#6の後〕／#8 確認点とGO後の取り込み〔#7の後〕／#9 Windows初回準備の手引き〔#6の後〕）
- `/implement` で #4 と #5 から着手する（どちらも先に済ませる作業なし）

**未解決の問題**

- Codex・Gemini の道具を Windows でそのまま動かせるか、月額プランで役割表のモデルが選べるかは未確認（初回準備で確かめる）

## 2026-10-03 指揮役は利用者のパソコン、使えないときは手動で続行

**決めたこと**

- 指揮役（Claude Code）と他社の道具（Codex・Gemini）は利用者のパソコンで動かす。外出先からは
  スマホの Claude アプリで遠隔操作する。各社へのログインはパソコンで一度だけ行う
- パソコンが使えないときもある。その場合は道具・モデルの切り替えと関わる回数が人任せになるが、
  それで開発が止まったり遅れたりしない作りにする
- パソコンが使えないときは Claude だけで全役割を代行して進め続け、他社による確認は次にパソコンが
  使えるときにまとめて行う。どちらで動くかは作業の始めに指揮役が自分で判定し、一言伝える
- 複製先では引き継ぎメモを空から始め、ひな型自身の用語集・決めた理由は複製先に写らない形で置く
- 利用者のパソコンは Windows
- 複製先の最初の会話で、指揮役が「ひな型から作った新しい案件だ」と判定し、写ってきたひな型の
  作業日誌（引き継ぎメモ・ひな型自身の用語集や決めた理由）を自動で片づけて白紙から始める。
  そのためひな型専用の記録は1つのフォルダにまとめる
- 役割表の初期値: 設計=Claude Opus／設計の確認=GPT-6.1 Sol と Google の一般向け最上位モデル（別々に）／
  実装・軽=Gemini Flash／実装・複雑=GPT-6.1 Sol／仕上げの確認=Claude Opus と GPT-6.1 Sol（別々に）／
  修正=Flash か Sol、設計変更のみ Opus。Gemini 4 Argon は招待制のため外した
- 途中確認は、最初に「動くもの」が1つできた時点で行う
- 既存の段取り（相談→計画書→小分け→実装→確認）はそのまま使い、各段階の担当を役割表で決める
- 役割表には代わりの担当も書き、使用上限に達したら自動でそちらへ回す
- 最終確認で GO が出たら指揮役が自動で本流へ取り込む
- 途中確認・最終確認は、3行の説明と画面写真（作るものによっては触れる画面へのリンク）をスマホへ送る

**次にやること**

- 利用者が「認識が揃った」と確認したら `/to-spec` で計画書にする。用語集と決めた理由（指揮役を利用者のパソコンに
  置き、使えないときは Claude 単独で続ける件）は、ひな型専用フォルダができた時点でそこへ書く
- パソコンでの初回準備時に、各社の月額プランで役割表のモデルが選べるか確かめる

**未解決の問題**

- 月額プランのログイン情報を遠隔の作業環境に保存して使うことが規約上許されるかは未確認

## 2026-10-02 ひな型として改良する方針と、定期確認の廃止

**決めたこと**

- この置き場所は案件ではなく**ひな型**（GitHub上もひな型に設定済み）。「何を作るか決める」
  「READMEを案件の説明に書き換える」という前回までの「次にやること」は誤りなので取り消す
- 提出物の時刻を決めた定期確認（約1時間おきの見回り）は廃止。`AGENTS.md` と `flow-map.md` の
  ルール8に明記した。知らせが届いたときに起きて対応する仕組みは残す
- 次の改良テーマ: 人が関わるのは「最初の相談・途中確認・最終確認」の3回だけにし、作業は
  Claude・GPT・Geminiの道具とモデルに自動で振り分ける。指揮は Claude Code が取り、他社の道具を
  内部から呼ぶ。役割と担当モデルの割り当ては表1枚にまとめ、書き換えだけで乗り換えられるようにする
- 利用者の契約は3社とも月額の有料プラン（APIの支払い設定ではない）

**次にやること**

- `/grill-with-docs` の続き: 月額プランで他社の道具をこの作業環境から自動で動かせるかの調査結果を
  踏まえ、指揮の方式を確定する
- 未回答の問い: 複製先では引き継ぎメモを空から始めるか／ひな型自身の用語集・決めた理由を
  複製先に写らない別の場所に書くか（どちらも「はい」を推奨済み）

**未解決の問題**

- 性能比較の数値（GPT-6 Astra、Gemini 4 Argon 等）は利用者が別の会話から持ち込んだもので、未検証

## 2026-09-21 サブエージェントの洗い直しで3件追加修正

**決めたこと**

- ここまでの2件の修正は自分だけで探していたので、サブエージェントに独立して全体を洗い直させた。
  見つかった3件を修正した
- (1) `/setup-matt-pocock-skills`を再実行すると、ベンダーのひな形で`docs/agents/domain.md`等を
  無条件に上書きし、今回までの穴埋めごと消える設計だった。`flow-map.md`のルールを
  「domain.mdが消えても1行で足りる」自己完結な内容に書き直し、加えて再実行時は
  現在の中身を読んで独自追記を残すよう`flow-map.md`にルール7を追加した
- (2) `handover-trim.sh`は上限を超えた古いメモを完全に削除する設計で、行き場が無かった。
  `docs/agents/handover-archive.md`へ退避してから削るよう書き直した（動作確認済み。
  会話開始時には読み込まれない保管庫）
- (3) `next-step`のドメイン文書チェックが、多コンテキスト構成の`CONTEXT-MAP.md`・
  `src/<context>/docs/adr/`を見ていなかったので追記した

**次にやること**

- `/grill-with-docs` で「何を作るか」を決める（前回から持ち越し。まだ未着手）
- 決まったら `/to-spec` → `/to-tickets` → `/implement` と進む
- `README.md` の冒頭をこのプロジェクトの説明に書き換える
- `docs/adr/`ができたら、`/code-review`実行時に実際にStandards軸へ渡るか、
  `/setup-matt-pocock-skills`を再実行しても穴埋めが残るか、両方まだ未検証

**未解決の問題**

- 今回もこの3件以外に穴が無いという保証は無い。サブエージェントの調査も
  「見た範囲では」の話であり、悉皆性の証明ではない

## 2026-09-21 フローを飛ばすと用語集・ADRが読まれない穴も修正

**決めたこと**

- 前回の`/code-review`修正は個別の穴を塞いだだけで、根はもっと広かった。
  `CONTEXT.md`・`docs/adr/`を読む指示は`/to-spec`等の個別スキルにしか書かれておらず、
  利用者が「そのまま作って」とフローを飛ばすと、その指示ごと消えて何も読まれない構成だった
- `docs/agents/domain.md`に「フローを飛ばしても読む」旨を明記し、`flow-map.md`（毎回自動読込）の
  ルール4にも同じ義務を追記した。`next-step`スキルも、`CONTEXT.md`/`docs/adr/`の**有無**しか
  見ていなかったのを、**中身を読んで食い違いがあれば一言伝える**よう直した

**次にやること**

- `/grill-with-docs` で「何を作るか」を決める（前回から持ち越し。まだ未着手）
- 決まったら `/to-spec` → `/to-tickets` → `/implement` と進む
- `README.md` の冒頭をこのプロジェクトの説明に書き換える
- 実際に `CONTEXT.md`・`docs/adr/` ができた後、フローを飛ばして直接実装を頼んでみて、
  今回の修正どおり読まれるか確認する（まだ未検証）

**未解決の問題**

- 今回も指示書を足しただけで、実地確認はしていない。`docs/adr/`が今も0件なので、
  「食い違いを検知して伝える」動作は一度も実際には動いていない

## 2026-09-21 ADRが検査されない欠陥を修正

**決めたこと**

- `/code-review` は `docs/adr/` を一切見ておらず、Standards担当のサブエージェントは
  事前に貼り付けた文書しか見えない隔離構成だった。ADRを書いても検査経路が無く、
  意味の無い記録になっていた
- `/code-review` 本体（vendored、編集禁止）は直さず、`docs/agents/domain.md` に橋渡し手順を追記し、
  `docs/agents/flow-map.md`（毎回自動読込）にも同じ趣旨のルールを追記して塞いだ

**次にやること**

- `/grill-with-docs` で「何を作るか」を決める（前回から持ち越し。まだ未着手）
- 決まったら `/to-spec` → `/to-tickets` → `/implement` と進む
- `README.md` の冒頭をこのプロジェクトの説明に書き換える
- 実際に `docs/adr/` にADRができた後、一度 `/code-review` を回して、
  今回の修正どおりADRがStandards軸に渡っているか確認する（まだ未検証）

**未解決の問題**

- 今回の修正は指示書（domain.md / flow-map.md）を足しただけで、
  `/code-review` を実際に走らせて動作確認はしていない


## テンプレートから作成

**決めたこと**

- この置き場所はテンプレートから複製したもの。開発の段取り（案内役・開始と終了の儀式・引き継ぎメモ）
  だけが入っており、製品のコードはまだ1行も無い
- 何を作るかはまだ決まっていない

**次にやること**

- `/grill-with-docs` で「何を作るか」を決める。私が質問を重ねるので、答えるだけでよい
- 決まったら `/to-spec` → `/to-tickets` → `/implement` と進む
- `README.md` の冒頭をこのプロジェクトの説明に書き換える（この1件も、書き換えたら消してよい）

**未解決の問題**

- 特になし
