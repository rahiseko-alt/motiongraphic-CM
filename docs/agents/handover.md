# 引き継ぎメモ

セッションをまたいで作業を再開するための記録。**新しいものを一番上に足す。**

- 1件の区切りは行頭の `## `。書式は `docs/agents/flow-map.md` の「引き継ぎメモ」に従う。
- 保存の上限と、会話開始時に読み込む件数は `.claude/hooks/session-start.sh` が持つ。
- 追記したら `sh .claude/hooks/handover-trim.sh` を実行して件数を整える。

---

## 2026-12-07 15秒ショート（07_dimension_cut_15s）を辛口2体審査で3ラウンド改修（91点 / 83点・未完成報告）

**決めたこと**

- `projects/2026-12-flow-practice/scenes/Scene07DimensionCut.tsx` と 28フレーム厳密同期（128.57 BPM）の自作音源 `assets/dimension/dimension_128bpm.wav` を作り直し、`flow-judge`（独立した辛口審査官2体・両方90点以上必須）を3ラウンド実戦運用した
  - 第1ラウンド：審査官1 **39点** ／ 審査官2 **44点**（不合格）
  - 第2ラウンド：審査官1 **46点** ／ 審査官2 **56点**（不合格）
  - 第3ラウンド：審査官1 **91点（合格）** ／ 審査官2 **83点（不合格・あと7点）**
- 第3ラウンドで「添付静止画2枚の1拍額縁プリント→ビートで風と動きへ解放」「浮いていた白壁実写の排除」「AI臭19項目違反ゼロ」「顔被りなしの2段ワイドクライマックス＋専用エンドカード」まで到達したが、規定の上限3ラウンド時点で審査官2が90点未満のため「未完成（不合格）」として正直に報告した

**次にやること**

- 恒平さんが `projects/2026-12-flow-practice/exports/07_dimension_cut_15s.mp4` を確認し、審査官2の残り7点を埋める第4ラウンド（①後半14f倍速を極端なマクロ質感ラッシュへ変更、②無音明けに2枚同時プリント解放のコールバック演出、③ラストを黒画面2連発から暖色ギャラリー紙＋濃インクへ反転、④コピーを仕掛け説明3連発から感情の着地へ変更）を回すか判断する
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` → `/flow-judge` で反映・審査・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `07_dimension_cut_15s.mp4` は審査官2（感情・感動）が 83/100 のため未合格（黒画面エンドカード2連発・中盤の2クリップ反復・コピーの重複が主因）
- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-06 品質プライド思想（Craft Ethos）と辛口2体・両方90点以上必須の品質関門（flow-judge）を実装

**決めたこと**

- 制作者の品質プライドと思想を `docs/agents/craft-ethos.md` に明文化し、`AGENTS.md` に登録した（「出せたからOK」禁止・体験と感情から逆算・世界観とテンポ厳守・AI臭排除・独立審査必須）
- 書き出し後の必須関門スキル `.claude/skills/flow-judge/SKILL.md` を新設し、`flow-to-remotion` の出口へ組み込んだ
  - 独立した辛口サブエージェント2体（**審査官1：整合性・禁止ルール・AI臭19項目・技術品質の厳格チェックマン**／**審査官2：見て楽しいか・凄いと感動するか人間の感情だけを採点するチェックマン**）を並列起動し、**両方90点以上**を取るまで「完成」報告を禁止する（最大3ラウンド、未達なら不合格として正直報告）

**次にやること**

- 次に作る動画・CMでは、`flow-plan` の企画・世界観・テンポ関門を通して制作し、書き出し後に `flow-judge`（辛口2体・両方90点以上）を実際に回して実戦運用する
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` → `/flow-judge` で反映・審査・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- `flow-judge`（辛口2体・90点以上関門）は新設直後のため、次回の制作物で初回実戦テストを行う
- 新テンプレート適用後の Google Flow 日本語イントネーション改善度は未実測
- `AivisSpeech` / `LatentSync` / `MuseTalk` はローカル環境へ未導入（必要時に導入）
- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

## 2026-12-06 技術ストック分離と「構成・世界観・テンポ整合性ゲート」を flow-plan へ追加

**決めたこと**

- 30秒ショート動画（`06_all_in_one_30s_short.mp4`）について「整合性がない・テンポが悪い・表現のクリエイティブさがない」という指摘を受け、モーショングラフィックスの実装手法だけを「技術ストック」として `docs/research/mg-technique-stock.md` へ分離した（表現の流用禁止を明記）
- `.claude/skills/flow-plan/SKILL.md` に「企画の核・統一された世界観・緩急とテンポ設計（生クリップ5〜6秒のベタ並べ禁止）」の構成ゲートを追加し、技術ありきで素材を繋ぐ失敗を防止した

**次にやること**

- 次に作る1本では、生成や実装に入る前に「誰に何を伝えるか・世界観・テンポ（フリとオチ）」の企画案を先に組んで合意してから制作する
- 自己紹介動画の BGM 有無・採用 BGM が決まれば `/flow-audio` → `/flow-to-remotion` で反映・再書き出しする
- クラウドワークス案件（`kame_71`）の契約成立・仮払い確認後、恒平さんの直接指示が出てから納品する

**未解決の問題**

- 新テンプレート適用後の Google Flow 日本語イントネーション改善度は未実測
- `AivisSpeech` / `LatentSync` / `MuseTalk` はローカル環境へ未導入（必要時に導入）
- `motiongraphic-CM-update` の別枝 `feat/lipsync-clip`（7.92秒リップシンク差し替え）は未マージ（必要なら取り込み可）
- クライアント側の契約同意・仮払い待ち、Flow Music 音源の手動ダウンロード待ち
- `.template/` の初回クリーンアップは未実施（別件として保留）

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

