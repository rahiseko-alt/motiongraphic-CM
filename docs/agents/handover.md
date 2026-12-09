# 引き継ぎメモ

セッションをまたいで作業を再開するための記録。**新しいものを一番上に足す。**

- 1件の区切りは行頭の `## `。書式は `docs/agents/flow-map.md` の「引き継ぎメモ」に従う。
- 保存の上限と、会話開始時に読み込む件数は `.claude/hooks/session-start.sh` が持つ。
- 追記したら `sh .claude/hooks/handover-trim.sh` を実行して件数を整える。

---

## 2026-12-09 45秒ポートフォリオ本編集（10シーン・TVバラエティ風テロップ9種＋新規5シーン）実装・60fps書き出し完了

**決めたこと**

- ユーザー方針を厳格適用：ボワンボワン（ズームブラー遷移）・どくんどくん（拍動スケール）・微妙なアップ引き（全シーン `scale=1.0` 固定）・しゃっしゃ系SFX（whoosh/shutter全廃）を撤去
- 実写・アニメ・クレイの喋り3シーンに**一言ごとのTVバラエティ風テロップ9種**（イッテQ型／水ダウ座布団型／ゴールデン決め型／ゴッドタン型／ポップピンク外フチ型／王道赤金決め型／オレンジ情報帯型／緑×黄ポップ2色型／超特大ツッコミ決め型）＋対応エフェクト（集中線・キラキラ星・回転サンバースト・スピード線＆紙吹雪・グローイン・横スライド）＋9種のシーン遷移（ディゾルブ・斜めワイプ・横スライド・右ワイプ・ホワイトフラッシュ等）を実装（`projects/2026-12-portfolio-45s/components/VarietyTelops.tsx`, `Composition.tsx`）
- 新規15本から色味・構図が被らないベスト5本（`s1_b_latte_art`・`s2_a_headphones`・`s3_c_morning_walk`・`s4_a_runner`・`s5_b_lens_flare`）を選定し、**ジャスト45.00秒（2700f @ 60fps・全10シーン・8ジャンルダブル4分割・商品使い回しゼロ）**を実装＆60fpsレンダリング・20フレーム目視検品まで完了
- 検品で見つかった2点（S05ヘッドホンの `-45dB` 位置調整・S09 4分割の `TECH CM` タグ位置を左上へ移動）もコード修正済み。エンドカード差し替え用として「案B（編集デスク手元＋暖かい光ボケ）」を発注済み（`origin/main` の `6a3cb66` で新S10マニフェストも追加済み）

**次にやること**

- `origin/main`（`6a3cb66`）に追加された新 S10 エンドカード素材を共有 Drive から取得し、`projects/2026-12-portfolio-45s/scenes/Scene06CTA.tsx` へ差し替える
- 45秒フル本編（`Portfolio45s-Full`, 2700f）を再レンダリング（2〜3チャンク分割）して自己完結HTMLプレイヤーでユーザーへ提示し、承認後に必須の3体独立審査（`/flow-judge`：全3名90点以上）を実行して納品完了とする

**未解決の問題**

- `/flow-judge`（3名独立審査）は最終S10差し替え後の再レンダリング待ちのため未実施

## 2026-12-09 45秒ポートフォリオ向け新規5シーン×3パターン＝全15本（1080×1920）を生成・NG7条件検品＆共有Drive保存完了

**決めたこと**

- 編集側ブリーフ（45秒・使い回しゼロ構成・NG7条件：文字/ロゴ禁止・勝手なズーム/ブレ禁止・上60%配置・9:16フルフレーム・1クリップ1カット連続6秒・白背景バストアップ回避・BGMなし）に従い、Google Flow 新規プロジェクト（`https://flow.google.com/project/13e9c073-d090-467c-abe2-1689fbcd7cd7`）で `Omni 1.2 Flash`（`720p`・`6秒`・18クレジット×15＝計270クレジット）の全15本を生成し、すべて `1080p アップスケール済み`（`1080×1920` / `24fps` / `5.97s`）でダウンロードした
- 全15本を5フレームQAコンタクトシートで目視検品し、NG7条件クリアを確認した上で共有 Google Drive フォルダ `MotionGraphic-CM-Flow-Assets/2026-12-portfolio-5scenes-3patterns`（ID: `16J5O-zKwj8Znl-Bz3d6rryzxTruN80y_`、リンク閲覧共有有効）へ全件アップロードし、`projects/2026-12-portfolio-5scenes-3patterns/assets/drive-manifest.json` を Git コミット＆プッシュした
- 併せて 09:00 定期リサーチ（`task-598`）で検証済みとなった「脱AIプラスチック肌（Micro-Relief）」「セーフティ誤爆回避の商用安全Deliveryタグ＋`(no subtitles)`ガード」を `flow-base` / `flow-lipsync` へ昇格済み（`4c95d8f`）

**次にやること**

- 共有 Drive フォルダ（`16J5O-zKwj8Znl-Bz3d6rryzxTruN80y_`）または `projects/2026-12-portfolio-5scenes-3patterns/assets/drive-manifest.json` から各シーンの採用パターン（A/B/C）を選び、既存4本＋新規5本＝全9本の45秒ポートフォリオ本編集（Remotion 60fps）へ組み込む

**未解決の問題**

- なし（全15本生成・目視QA・共有Drive保存・マニフェスト記録すべて完了）

## 2026-12-08 Google Flow 実動画5本生成・共有Drive保存スキル＆7カテゴリ定期リサーチ自動化・45秒ポートフォリオRound 3審査完了

**決めたこと**

- **共有 Google Drive フォルダ＆保存スキル (`flow-drive-sync`)**: 専用共有フォルダ `MotionGraphic-CM-Flow-Assets`（ID: `1UqlVRqLOohO7VjOP6619JxegotpQ1QPK`、リンク閲覧共有有効）を作成し、Google Flow に接続できない別 AI でも取得できる `.claude/skills/flow-drive-sync/SKILL.md` を整備した。
- **定期接続維持＆7カテゴリ定期リサーチ自動化 (`flow-research-loop`)**: 20分間隔の Google Flow タブ軽量キープアライブ（`task-597`・クレジット消費0）と、毎朝9時の7カテゴリ調査→検証→スキル化ループ（`task-598`・`.claude/skills/flow-research-loop/SKILL.md`）を設定した。初回調査12件を `docs/research/auto-video-ai-digest.md` へ記録し、実機検証済みの3手法（J-Cut＋オーバーラップ遷移、126 BPM 厳密拍同期、48kHz CBR＋宣言的ダッキング）を `.claude/skills/flow-to-remotion/SKILL.md` へ昇格済み。
- **Google Flow 実素材10点（30クレジット）＆45秒ポートフォリオ Round 3**: 新規プロジェクト（`69014b3e-21d6-45ee-9765-f33956788a00`）で100%オリジナルの静止画5枚（0クレジット）＋実リップシンク・実アニメーション動画5本（`Omni 1.2 Flash` `360p`→無料`720p`・計30クレジット）を生成し、全10点＋Round 3書き出し動画 `BeautyPortfolio_45s.mp4`（ID: `19AptB1IuzyNyjI1BSG-a0-T-yvkk9J2z`）を共有 Drive（`2026-12-beauty-portfolio`・ID: `1OdP8Z-V1OnxV2VNPGARV5l4fgqKpc7ls`）へ保存＆ `drive-manifest.json` 記録済み。
- **辛口3体審査（`flow-judge` 最大3ラウンド）結果 — 誠実に「未完成（2/3 PASS）」判定**:
  - **審査官1（整合性・禁止ルール）**: `68 → 88 → 91 / 100` (**PASS**)
  - **審査官3（世界水準MG・60fps）**: `47 → 66 → 90 / 100` (**PASS**)
  - **審査官2（感情・感動）**: `43 → 41 → 39 / 100` (**REJECT** — 根本原因は編集ではなく「5素材のうちアニメ・クレイ・イラストのモチーフが美容世界観に統一されていない点」と「5素材を45秒へ引き伸ばした既視感」）

**次にやること**

- ユーザー方針を確認し、審査官2（感情・感動）も90点以上へ引き上げる場合は、①全スタイル（アニメ・クレイ・イラスト）を**美容・コスメ世界観に統一した新素材**へ差し替えるか、②尺を25〜30秒へ凝縮して重複カットをゼロにする方向で再構成する
- 既存の別案件 `projects/2026-12-portfolio-45s/`（`src/Root.tsx` 経由の未配置ローカル `.wav` 参照）を使う場合は、Colab 側またはローカルへ音声を再配置する

**未解決の問題**

- `BeautyPortfolio_45s.mp4` は技術・MG面では2体合格（91点・90点）だが、審査官2（感情・世界観統一）が39点で未達のため、厳格ルールに従い「未完成」として引き継ぐ
- Windows スリープや Chrome 再起動時のデバッグ許可ダイアログは OS/ブラウザ仕様上バイパス不可（20分キープアライブはアイドル切断防止まで）

## 2026-12-07 PC環境でGoogle Flow旧試作4件を削除し、本物動画・本物リップシンクのポートフォリオ（Round 3コードまで）を構築

**決めたこと**

- Google Flow（`https://flow.google.com/`・ULTRAプラン・残クレジット約10,000）へログインし、12/06の旧試作プロジェクト4件（`052f7ced-ab70-4ed3-add4-90f72fc6ea6c` 他3件）をすべて削除した（12/04以前の本番・既存案件は維持）
- 新規 Flow プロジェクト（`3ca0b110-081f-4984-ab36-874961eb869d`）で完全オリジナル基準画像4枚（`Nano Banana 2.1 / Pro`・0クレジット）と、本物の動く動画・本物日本語リップシンク6本（`Veo 3.1 - Lite` 1本＋`Omni 1.2 Flash` 5本：実写・アニメ・3Dクレイ・無印美容セラム・CTA）を生成・ダウンロードし、コンタクトシートと音声波形で偽リップシンク・静止画ズーム無しを実測確認した
- `projects/2026-12-portfolio-45s/` を構築し、`scripts/render-scene.mjs` に進捗表示（`onProgress`）と `--fast` モードを追加した。PCが2コア環境のため書き出しは Google Colab（Pro+ T4ランタイム）へ移行し、`flow-judge`（辛口3体）を2ラウンド実施した
  - Round 1（45秒版）: 31 / 38 / 46（全REJECT）
  - Round 2（28秒高密度版・`bbacbe4`）: **審査官1：93点 PASS**／審査官2：66点／審査官3：53点
  - Round 3 改修コード（26秒版・`c614d5e`：冒頭LOG→ゴールドセラム光学ワイプ、`useBeatSync` 126 BPM連動、ウィップズーム遷移、発話中パンチインリフレーム、exact 9:16 2×2 4世界統合クアッドグリッド、静かな署名エンドカード）を `main` へプッシュ済み（Colab 書き出し途中でセッション終了指示により中断）

**次にやること**

- Google Colab（`https://colab.research.google.com/drive/1h81wdB_SP43nY5vjxqAQpPKtV5jLEE5k`、Pro+ の高RAM/多コアまたはT4ランタイムへ再接続）で Round 3（`c614d5e`・26秒＝1,560フレーム）の `Portfolio_26s_R3.mp4` を書き出してダウンロードし、`loudnorm=I=-14:TP=-1.5` 適用後に `flow-judge` Round 3（辛口3体すべて90点以上）を実行して合否確定する
- 自己紹介動画（`projects/2026-12-mei-jikoshokai/`）の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` → `/flow-judge` で反映・審査・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `Portfolio_26s_R3.mp4`（Round 3）はコードのみ `main`（`c614d5e`）に反映済みで、Colab 側の書き出し完了・ダウンロード・Round 3 辛口3体審査が未完（ローカル PC には `projects/2026-12-portfolio-45s/assets/clips/*.mp4` と `exports/Portfolio_28s_R2.mp4` が残っている）
- 2コア PC 環境では Remotion のローカル書き出しが非常に重いため、今後も Colab Pro+ での書き出しを前提とする（`.mp4` 素材は `.gitignore` 対象のため、Colab ランタイム切断後は再アップロードが必要）
- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-07 偽リップシンク試作2件を完全削除し、本物の動画・リップシンクでゼロからやり直す引き継ぎを固定

**決めたこと**

- 今回の試作プロジェクト2件（`projects/2026-12-flow-practice/`・`projects/2026-12-beauty-portfolio/`）は、静止画の口元を歪めた偽リップシンクや動かないイラスト・ズーム止まりの低品質だったため、`main`（`a629d98`）からすべて完全削除した
- 派生リポジトリ2本（`motiongraphic-CM-update` の `main` と `Motion-Agent` の `claude/kind-galileo-4iws9n`）の統合、および制作ルール一式（9スキル分岐フロー・AI臭19項目禁止・日本語イントネーション指針・MG技術ストック・Craft Ethos・辛口3体90点以上関門）はすべて `rahiseko-alt/motiongraphic-CM` の `main` へマージ・反映済みのまま保持した
- 今後は「静止画のOpenCV口元歪め等の偽リップシンク」「動かない絵のズームごまかし」を絶対禁止とし、必ず本物の動く動画・本物のリップシンク素材で作る方針を固定した

**次にやること**

- Chrome のリモートデバッグ（`chrome://inspect/#remote-debugging`）を有効化（または許可ダイアログ承認）したうえで、Google Flow 内に残っている旧試作動画・プロジェクト（`052f7ced-ab70-4ed3-add4-90f72fc6ea6c` 等）を削除する
- ゼロから45秒前後ショート動画（動画編集者ポートフォリオ：冒頭2秒掴み・YouTube風テロップ・ワイプ・テンポ良いカット・全編同じ声＋自然な日本語・音楽・著作権安全なオリジナル実写/アニメ/3Dの本物リップシンク・本当に動くイラスト・美容系商品紹介）を作り直す
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` → `/flow-judge` で反映・審査・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- Chrome リモートデバッグ接続がタイムアウトしているため、Google Flow 内の旧動画削除と本物の動画・リップシンク生成が未着手（PCにNVIDIA GPUも無いためローカルAI動画/リップシンク生成は不可）
- `flow-judge` の静止画コンタクトシート審査だけでは「口パクの実際の同期」「絵が本当に動いているか」を見抜けない穴が判明したため、次回は動画の実再生・実動き確認も審査条件に含める必要がある
- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

