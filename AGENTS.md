# AGENTS.md

## Agent skills

Skills come from [mattpocock/skills](https://github.com/mattpocock/skills), installed into `.claude/skills/` with `npx skills add mattpocock/skills` and pinned in `skills-lock.json`. Do not edit them locally; update with `npx skills update`.

### Issue tracker

Issues and specs live as GitHub issues in this repo, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: `CONTEXT.md` at the repo root, ADRs in `docs/adr/`. Both are created lazily by `domain-modeling`. See `docs/agents/domain.md`.

While working on the template itself (`.template/` exists), the template's own glossary and ADRs live in `.template/CONTEXT.md` and `.template/docs/adr/` instead, so they are not copied into new projects (`.template/` is removed in a copy on its first session). Read and enforce them exactly as you would the root ones.

## Navigation (repo-local)

This repo may be driven by a non-engineer. Never assume the user knows which slash command to run.

- The `next-step` skill (`.claude/skills/next-step/`, repo-local, not from mattpocock/skills) diagnoses where the work currently stands and proposes exactly one command to run next.
- A `SessionStart` hook in `.claude/settings.json` loads `docs/agents/flow-map.md` into context at the start of every session.
- Before writing implementation code for a request that has not been through the flow, run `next-step` first. Skip it only if the user explicitly says to go straight to code.
- Session ceremonies: `s` reports where the last session left off (run it at the top of the first reply of every session, unprompted); `f` drives the repo to a state where the container can be destroyed safely and then declares, with evidence, whether it is safe to close. Both are repo-local skills, triggered by the bare letter or the slash command.
- Never schedule timed check-ins on yourself (`send_later`, `create_trigger`, `/loop`, `ScheduleWakeup` or similar), including the default "safety-net check-in" after opening a PR. Watch PRs only through event delivery (`subscribe_pr_activity`). The only exception is a check-in the user explicitly asks for in the moment.
- `docs/agents/handover.md` carries state across sessions: the container is ephemeral, so anything not written there is lost. Append a new entry at the top when work is shipped or a direction is agreed, run `.claude/hooks/handover-trim.sh`, and commit it immediately. `.claude/hooks/session-start.sh` owns the retention and read-window numbers; don't restate them elsewhere.

## Development flow

### Starting new work, or adding a feature to an existing codebase

`/grill-with-docs` -> `/conduct`

`/conduct` (repo-local, `.claude/skills/conduct/`) runs everything after the first conversation without asking the user anything except at the mid-point check and the final check: spec, design review, tickets, implementation, final review, fixes, and merge on GO. Each stage is handed to an assignee (tool + model) picked by the router (`.claude/router/route.sh`) from the role table (`.claude/router/roles.txt`). Swapping models means editing only that table. When Codex and Gemini are unavailable it continues in solo mode with Claude and records the other vendors' reviews as `deferred-review` issues for later.

The manual path still works: `/grill-with-docs` -> `/to-spec` (when a spec is warranted) -> `/to-tickets` -> `/implement`

`/grill-with-docs` is the single entry point, whether or not code exists yet. It drives both `/grilling` and
`/domain-modeling`, so the vocabulary and the decisions land in `CONTEXT.md` and `docs/adr/` instead of
evaporating with the session. Those files are created lazily, so there is nothing to write and nothing to skip
when a repo is still empty. `/grill-me` is installed but deliberately unused: it runs `/grilling` alone, so it
records nothing.

`/implement` drives `/tdd` at pre-agreed seams: red -> green, one behaviour at a time, tested through the public interface rather than implementation details, one vertical slice per loop. It closes with `/code-review` before committing.

### Before a large feature, when code is hard to test, or when structure has grown complex

`/improve-codebase-architecture` -> pick a candidate -> `/grill-with-docs` or `/codebase-design` -> `/to-spec` -> `/to-tickets` -> `/implement`

`/improve-codebase-architecture` is a survey: it explores the codebase and hands back candidates. It never rewrites code on its own. Only the candidate the user picks goes through the flow above.

## Creative & Studio Rules (Google Flow / Remotion)

When creating video/image assets, storyboards, or Remotion CM projects in this repo, **always start from `/flow-start`** (repo-local skills under `.claude/skills/flow-*/`) and follow the repo-local playbooks:

- **Entry & diagnosis (supports mid-flight jump-in & revisions)**: `/flow-start` (`.claude/skills/flow-start/`) first checks whether this is a new project or a mid-flight revision/inspiration, then routes directly to only the needed skills (never forcing a restart from step 1 on revisions):
  - **Planning & cut breakdown (new or diff-update)**: `/flow-plan` (defines scenes/durations/skill assignments, or updates only affected scenes on mid-flight changes)
  - **Google Flow shared foundation**: `/flow-base` (pre-flight checks, 0-credit 3-panel character sheet, 360p→720p 2-stage generation, recovery & legal rules; skipped when no Flow clip is needed)
  - **Use-case branches (all optional/selectable)**: `/flow-lipsync` (Japanese lip-sync with `Omni 1.2 Flash`), `/flow-camerawork` (text-driven camera motion & angle/prop edits with `Omni 1.2 Flash`), `/flow-broll` (low-cost 5-credit backgrounds & inserts with `Veo 3.1 - Lite`), `/flow-motiongraphic` (optional 0-credit Remotion motion graphics), `/flow-audio` (optional/skippable Flow Music BGM, external voiceover, and beat-sync JSON)
  - **Shared exit & partial re-render**: `/flow-to-remotion` (trimming, compositing, native text/telop, BGM ducking, and full or single-scene 60fps render)
  - **Google Drive shared asset archive**: `/flow-drive-sync` (`.claude/skills/flow-drive-sync/`) — immediately upload every original Google Flow video/image to the shared Drive folder `MotionGraphic-CM-Flow-Assets` (`1UqlVRqLOohO7VjOP6619JxegotpQ1QPK`) and commit `projects/<YYYY-MM>-<slug>/assets/drive-manifest.json` so any AI without Google Flow access can fetch and reuse the assets.
  - **Periodic 7-category AI video research & skill promotion**: `/flow-research-loop` (`.claude/skills/flow-research-loop/`, log at `docs/research/auto-video-ai-digest.md`) — research 7 categories (再現性 / イラスト生成 / キャラ維持 / カメラワーク / カットワーク / イントネーション / それ以外), verify high-impact candidates, and promote only proven wins into `.claude/skills/flow-*/SKILL.md`.
  - **Mandatory Quality & Pride Gate (90+ from ALL 3 harsh critics)**: `/flow-judge` (`.claude/skills/flow-judge/`, backed by `docs/agents/craft-ethos.md`) — NEVER declare a video "complete" until THREE independent harsh subagents (**Critic 1: Consistency & Anti-Slop Rules Auditor**, **Critic 2: Human Emotion / Fun / Awe Critic**, AND **Critic 3: World-Class Motion Graphics, Mobile Smoothness & Direction-Contribution Critic**) ALL score the rendered output **>= 90/100**. If any critic scores `< 90`, fix the root cause, re-render, and re-judge (max 3 rounds; never fake a pass).
- **Reference playbooks & reports**:
  - `docs/agents/craft-ethos.md`: Creator's pride & craft philosophy (never ship soulless tech demos; start from emotion, coherence, and pacing).
  - `docs/studio-workflow.md`: Folder layout (`projects/<YYYY-MM>-<slug>/`), Remotion 60fps render settings, deterministic audio beat-sync (`audio_analysis.json`), and Git rules (`exports/*.mp4` excluded).
  - `docs/google-flow-playbook.md`: Verified Google Flow UI rules (current models `Omni 1.2 Flash` / `Veo 3.1 - Lite` / `Nano Banana 2.1`, deprecation warnings, 3-panel character sheets, cost guards, SceneBuilder extend/edit, and Remotion compositing patterns).
  - `docs/research/google-flow-youtube-report.md`, `docs/research/google-flow-lipsync-camerawork.md`, `docs/research/google-flow-lipsync-camerawork-x.md`: Verbatim research reports (consult when deeper context or prompt examples are needed).
  - `docs/research/anti-ai-slop-guide.md`: Verbatim 3-part anti-AI-slop research report (10 video-AI rules + 9 Remotion/UI/design prohibitions + fact-check notes; reflected into `flow-base`, `flow-motiongraphic`, and `flow-to-remotion`).
  - `docs/research/japanese-intonation-oss-guide.md`: Japanese pitch-accent prompt protocol for Google Flow (`Omni 1.2 Flash` / `Veo 3.1`) + OSS TTS (`AivisSpeech`, `Style-Bert-VITS2`, `VOICEVOX`, `Fish Speech`) and OSS lip-sync (`LatentSync`, `MuseTalk`) hybrid workflow (reflected into `flow-lipsync` and `flow-audio`).

## Motion Agent（映像制作・品質審査ゲート）

This repo also hosts **Motion Agent v0.1** (merged from `rahiseko-alt/Motion-Agent`): a single video-production desk (`tools/motion.py`, `config/engines.json`, `docs/WORKFLOW.md`, `.claude/skills/motion-agent/SKILL.md`) with approval gates (motion rules, storyboard), mechanical QA, and independent critic review.

- **最初に**: `docs/WORKFLOW.md` と `config/engines.json` を読み、`python tools/motion.py doctor` で環境を確認する。案件は `python tools/motion.py init <案件ID>` で `jobs/<案件ID>/` に作成（既存案件は `status` を先に実行）。`jobs/` はコミットして残す（`analysis/frames/` のみ除外）。
- **絶対規則**: 動きの参考動画を優先（無ければ意図を明示して独自の `motion-rules.md` を作成）／絵コンテ承認まで本制作しない／単一マスタータイムライン＋固定シード再現／本番動画は独立した批評ロールで審査し、機械計測と主観審査を分離（未計測項目を pass にしない）／原則最大3回修正し未解決なら未完成として報告。
- **Google Flow × Remotion との併用**: Google Flow クリップ生成・Remotion 60fps 合成は上記の `/flow-start` 群を使い、本格CM案件の設計・絵コンテ承認・独立審査ゲート・納品検査（`deliver`）には Motion Agent を併用する。
