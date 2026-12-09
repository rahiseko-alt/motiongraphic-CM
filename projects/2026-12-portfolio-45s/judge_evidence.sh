#!/usr/bin/env bash
# Build judge evidence from the rendered MP4 (flow-judge prep): contact sheets, per-scene strips,
# mouth strips for talk scenes, motion diffs, probe + loudness.
set -euo pipefail
V=$1; O=$2; mkdir -p "$O"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,sample_rate -of compact "$V" > "$O/probe.txt"
ffmpeg -v info -i "$V" -af ebur128=peak=true -f null - 2>&1 | grep -A16 "Summary" > "$O/loudness.txt" || true
ffmpeg -v info -i "$V" -af silencedetect=n=-35dB:d=0.2 -f null - 2>&1 | grep silence_ > "$O/silence.txt" || true
# Overview: 24 frames every ~1.875s, 6x4
ffmpeg -v error -y -i "$V" -vf "fps=24/45,scale=270:-1,tile=6x4" -frames:v 1 "$O/overview_24.jpg"
# Per-scene strips (scene start seconds from the master timeline) - 6 frames at 0.25s steps from +0.5s
starts=(0 2.8 6.8 10.767 14.767 18.867 22.833 25.633 27.533 31.133 34.567 40.867)
names=(01hook 02live 03matcha 04anime 05watch 06clay 07drone 08dolly 09coupe 10crane 11grid 12cta)
for i in "${!starts[@]}"; do
  ffmpeg -v error -y -ss "$(python3 -c "print(${starts[$i]}+0.5)")" -i "$V" -vf "fps=4,scale=360:-1,tile=6x1" -frames:v 1 "$O/scene_${names[$i]}.jpg"
done
# Mouth strips for talk scenes (upper-middle crop) at 0.25s
# name:sceneStart:cropY (crop 480x300 centred on each character's mouth; 8 frames @0.25s inside the scene only)
for n in 02live:2.8:560 04anime:10.767:740 06clay:18.867:900; do
  IFS=: read -r k s y <<< "$n"
  ffmpeg -v error -y -ss "$(python3 -c "print($s+0.4)")" -t 2.0 -i "$V" -vf "fps=4,crop=480:300:300:$y,scale=240:-1,tile=8x1" -frames:v 1 "$O/mouth_${k}.jpg"
done
# Motion: mean abs inter-frame diff per scene (0.25s spacing)
python3 - "$V" "$O" <<'EOF'
import subprocess, sys, numpy as np
V,O=sys.argv[1],sys.argv[2]
starts=[0,2.8,6.8,10.767,14.767,18.867,22.833,25.633,27.533,31.133,34.567,40.867]
names="01hook 02live 03matcha 04anime 05watch 06clay 07drone 08dolly 09coupe 10crane 11grid 12cta".split()
out=[]
for s,n in zip(starts,names):
    raw=subprocess.run(["ffmpeg","-v","error","-ss",str(s+0.5),"-i",V,"-vf","fps=4,scale=180:320,format=gray","-frames:v","6","-f","rawvideo","-"],capture_output=True).stdout
    a=np.frombuffer(raw,np.uint8).reshape(-1,320,180).astype(float)
    d=[np.abs(a[i+1]-a[i]).mean() for i in range(len(a)-1)]
    out.append(f"{n}: mean_interframe_diff={np.mean(d):.2f} per_step={[round(x,2) for x in d]}")
open(f"{O}/motion.txt","w").write("\n".join(out)+"\n")
EOF
echo EVIDENCE_OK
