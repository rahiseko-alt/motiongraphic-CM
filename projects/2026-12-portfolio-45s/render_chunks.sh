#!/usr/bin/env bash
# Chunked 60fps render for the 2-core container: 3 muted video chunks + 1 wav, then lossless concat & mux.
set -uo pipefail
cd "$(dirname "$0")/../.."
P=projects/2026-12-portfolio-45s
E=$P/exports
T=$E/.chunks
mkdir -p "$T"
ENTRY=$P/index.ts
COMP=Portfolio45s-Full
R() { npx remotion render "$ENTRY" "$COMP" "$@" --concurrency=2 --log=error; }
[ -s "$T/a.wav" ] || R "$T/a.wav" --codec=wav || exit 1
i=0
for range in 0-899 900-1799 1800-2699; do
  i=$((i+1))
  [ -s "$T/v$i.mp4" ] || R "$T/v$i.mp4" --codec=h264 --crf=18 --muted --frames=$range || exit 1
  echo "chunk $i done"
done
printf "file 'v1.mp4'\nfile 'v2.mp4'\nfile 'v3.mp4'\n" > "$T/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$T/list.txt" -i "$T/a.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest "$E/Portfolio45s_v2.mp4" || exit 1
echo RENDER_OK
