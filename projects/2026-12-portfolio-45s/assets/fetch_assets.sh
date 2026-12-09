#!/usr/bin/env bash
# Fetch all video clips for Portfolio45s from the shared Drive (link-shared, no auth needed).
# Container is ephemeral: run this before rendering. Clips are git-ignored binaries.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p clips clips_new clips_pro
dl() { [ -s "$2" ] || curl -sfL -o "$2" "https://drive.google.com/uc?export=download&id=$1"; }

# Original 4 (2026-12-beauty-portfolio)
dl 1Sz45ex6AuN2z0QhHVDV9cBUK3X1yaXOr clips/clip_1_live.mp4
dl 1YYzOlz6D8m9A40uAydiGQ9wts3yFUsud clips/clip_2_anime.mp4
dl 1O5fLBZu4zo7V25aoyNiQXJT28x5lVYd4 clips/clip_3_clay.mp4
dl 1Ph0X-Ed8HFTUcmYvsr8wRqmJtC54hPmj clips/clip_4_serum.mp4

# 5 scenes x 3 patterns + S10 (2026-12-portfolio-5scenes-3patterns)
M=../../2026-12-portfolio-5scenes-3patterns/assets/drive-manifest.json
jq -r '.assets[] | "\(.drive_file_id) \(.filename)"' "$M" | while read -r id f; do dl "$id" "clips_new/$f"; done

# Pro camerawork pack C1-C6 (2026-12-pro-camerawork-pack)
M=../../2026-12-pro-camerawork-pack/assets/drive-manifest.json
jq -r '.assets[] | "\(.drive_file_id) \(.filename)"' "$M" | while read -r id f; do dl "$id" "clips_pro/$f"; done

# Aliases used by assets.ts
cp -n clips_new/S1_B_latte_art_steam_1080p.mp4 clips_new/s1_b_latte_art.mp4
cp -n clips_new/S2_A_matte_headphones_1080p.mp4 clips_new/s2_a_headphones.mp4
cp -n clips_new/S3_C_morning_park_walk_1080p.mp4 clips_new/s3_c_morning_walk.mp4
cp -n clips_new/S4_A_urban_runner_slowmo_1080p.mp4 clips_new/s4_a_runner.mp4
cp -n clips_new/S5_B_camera_lens_flare_1080p.mp4 clips_new/s5_b_lens_flare.mp4
echo done
