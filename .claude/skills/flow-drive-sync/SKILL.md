---
name: flow-drive-sync
description: Google Flowで生成した動画・画像アセットを専用の共有Google Driveフォルダ（MotionGraphic-CM-Flow-Assets）へ即座に保存し、drive-manifest.json を生成・更新するスキル。Google Flowに接続できない別環境・別AIでもアセットを再利用できるようにする。
---

# flow-drive-sync — Google Drive 共有保存＆他AI引き継ぎスキル

Google Flow（ブラウザ接続が必要な環境）で生成したオリジナル動画・画像素材を、**専用の共有 Google Drive フォルダ**へ保存し、Google Flow に接続できない別の AI や別 PC でもそのまま取得・編集できるようにするスキルです。

## 専用共有フォルダ（確定・共有済み）

- **フォルダ名**: `MotionGraphic-CM-Flow-Assets`
- **Root Folder ID**: `1UqlVRqLOohO7VjOP6619JxegotpQ1QPK`
- **URL**: `https://drive.google.com/drive/folders/1UqlVRqLOohO7VjOP6619JxegotpQ1QPK`
- **共有設定**: リンクを知っている全員が閲覧・ダウンロード可能（`anyone` / `reader`、検索インデックス非公開）

> [!CAUTION]
> このフォルダはリンク共有（閲覧可）です。**APIキー、`.env`、認証情報、著作権侵害のおそれがある参考画像、個人情報**は絶対にアップロードしないでください。アップロードしてよいのは **100%オリジナルの生成素材・完成動画・マニフェスト** のみです。

---

## 1. アップロード手順（Google Flow 生成直後に必ず実行）

### 1-1. `gdrive` CLI の確認
```powershell
gdrive --version
# 未初期化の場合のみ1回実行:
# & "C:\Users\user\.gemini\config\plugins\gdrive\scripts\gdrive.cmd" --version
```

### 1-2. 案件サブフォルダの作成（未作成の場合）
ルートフォルダ（`1UqlVRqLOohO7VjOP6619JxegotpQ1QPK`）配下に `<YYYY-MM>-<slug>` を作成する（親フォルダのリンク共有設定を自動継承します）。
```powershell
gdrive readonly search --parent 1UqlVRqLOohO7VjOP6619JxegotpQ1QPK --name-contains "<YYYY-MM>-<slug>"
# 存在しない場合のみ作成:
gdrive mutate mkdir "<YYYY-MM>-<slug>" --parent 1UqlVRqLOohO7VjOP6619JxegotpQ1QPK
```

### 1-3. 生成アセットの一括アップロード
ダウンロード直後の `.mp4` / `.jpg` / `.png` を案件サブフォルダへアップロードし、返ってきた **File ID** を控える。
```powershell
gdrive mutate upload "<LOCAL_FILE_PATH>" --parent <PROJECT_FOLDER_ID>
```
既存ファイルを差し替える場合は重複アップロードせず更新する：
```powershell
gdrive mutate update <EXISTING_FILE_ID> --file "<LOCAL_FILE_PATH>"
```

### 1-4. `drive-manifest.json` の保存と Git コミット
`projects/<YYYY-MM>-<slug>/assets/drive-manifest.json` を作成・更新し、**Git にコミットして push** する（動画本体を Git に載せなくても、別AIがこの JSON を読むだけで全素材を取得できる）。

```json
{
  "root_folder_id": "1UqlVRqLOohO7VjOP6619JxegotpQ1QPK",
  "root_folder_url": "https://drive.google.com/drive/folders/1UqlVRqLOohO7VjOP6619JxegotpQ1QPK",
  "project_folder_id": "<PROJECT_FOLDER_ID>",
  "project_folder_url": "https://drive.google.com/drive/folders/<PROJECT_FOLDER_ID>",
  "updated_at": "2026-12-08T06:30:00+09:00",
  "assets": [
    {
      "filename": "01_live_creator.mp4",
      "local_path": "projects/<YYYY-MM>-<slug>/assets/01_live_creator.mp4",
      "drive_file_id": "<FILE_ID>",
      "drive_view_url": "https://drive.google.com/file/d/<FILE_ID>/view",
      "direct_download_url": "https://drive.google.com/uc?export=download&id=<FILE_ID>",
      "type": "video",
      "model": "Omni 1.2 Flash",
      "resolution": "720p (upscaled from 360p)",
      "duration_sec": 6.0,
      "credits": 6,
      "notes": "Original live-action creator, real lip-sync"
    }
  ]
}
```

---

## 2. 別AI・別環境での復元手順（Google Flow 接続不要）

Google Flow に接続できない AI や環境では、まず `projects/<YYYY-MM>-<slug>/assets/drive-manifest.json` を読み、以下のいずれかで素材を取得する：

### 方法 A: `gdrive` CLI が使える環境（推奨）
```powershell
gdrive readonly download <FILE_ID> --out "projects/<YYYY-MM>-<slug>/assets/<filename>"
```

### 方法 B: `gdrive` CLI が無い環境（`curl` / Python）
リンク共有（`anyone` / `reader`）が有効なため、直リンクから直接取得できる：
```bash
curl -L "https://drive.google.com/uc?export=download&id=<FILE_ID>" -o "projects/<YYYY-MM>-<slug>/assets/<filename>"
```

---

## 完了チェックリスト
- [ ] 生成した全 `.mp4` / `.jpg` / `.png` が `MotionGraphic-CM-Flow-Assets/<YYYY-MM>-<slug>/` にアップロード済み
- [ ] `projects/<YYYY-MM>-<slug>/assets/drive-manifest.json` に全 File ID と URL・モデル・メタデータが記録済み
- [ ] 著作権アウトの参考画像や認証情報が含まれていないことを確認済み
- [ ] `drive-manifest.json` を Git コミット＆プッシュ済み
