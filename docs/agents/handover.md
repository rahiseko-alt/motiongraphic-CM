# 引き継ぎメモ

セッションをまたいで作業を再開するための記録。**新しいものを一番上に足す。**

- 1件の区切りは行頭の `## `。書式は `docs/agents/flow-map.md` の「引き継ぎメモ」に従う。
- 保存の上限と、会話開始時に読み込む件数は `.claude/hooks/session-start.sh` が持つ。
- 追記したら `sh .claude/hooks/handover-trim.sh` を実行して件数を整える。

---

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

