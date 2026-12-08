---
description: Commit the current changes with a message in the repo's style
argument-hint: [extra instructions]
model: haiku
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git add:*), Bash(git commit:*)
disable-model-invocation: true
---

## Context

- Status: !`git status --short --branch`
- Staged diff stat: !`git diff --cached --stat`
- Unstaged diff stat: !`git diff --stat`
- Staged diff (lockfiles and generated files excluded, see the stats for those):
!`git diff --cached -- . ':(exclude,glob)**/package-lock.json' ':(exclude,glob)**/yarn.lock' ':(exclude,glob)**/pnpm-lock.yaml' ':(exclude,glob)**/bun.lock' ':(exclude,glob)**/Cargo.lock' ':(exclude,glob)**/poetry.lock' ':(exclude,glob)**/uv.lock' ':(exclude,glob)**/go.sum' ':(exclude,glob)**/flake.lock' ':(exclude,glob)**/*.min.js' ':(exclude,glob)**/*.map' ':(exclude,glob)**/dist/**' ':(exclude,glob)**/__snapshots__/**' | head -c 40000`
- Unstaged diff (same exclusions):
!`git diff -- . ':(exclude,glob)**/package-lock.json' ':(exclude,glob)**/yarn.lock' ':(exclude,glob)**/pnpm-lock.yaml' ':(exclude,glob)**/bun.lock' ':(exclude,glob)**/Cargo.lock' ':(exclude,glob)**/poetry.lock' ':(exclude,glob)**/uv.lock' ':(exclude,glob)**/go.sum' ':(exclude,glob)**/flake.lock' ':(exclude,glob)**/*.min.js' ':(exclude,glob)**/*.map' ':(exclude,glob)**/dist/**' ':(exclude,glob)**/__snapshots__/**' | head -c 40000`
- Recent commit subjects, for FORMAT only (casing, tense, prefix/gitmoji usage), not for emoji selection:
!`git log --no-merges -20 --pretty=format:%s`

## Task

Create a single git commit.

1. No changes at all: reply "No changes to commit" and stop.
2. Only untracked files (`??`): list them, tell Joe to `git add` the ones to commit, and stop.
3. Something is staged: the message describes ONLY the staged changes. Do not stage anything else.
4. Nothing staged: run `git add -A`, and the message describes everything.
5. Commit with `git commit -m "<subject>"`, adding `-m "<body>"` when there is a body.
6. Reply with only the short hash and the full commit message. Use no other tools.

**IMPORTANT**: Before creating commit messages:
1. Examine the recent commit subjects to understand the repository's subject *format*: gitmoji vs conventional commits vs plain, capitalization, tense, prefix/scope style, subject length.
2. Match that format exactly — if the repo never uses gitmoji, do not introduce it; if it always uses `type(scope):`, use it — but DO NOT just copy the most-frequent gitmoji. Pick the gitmoji that genuinely fits THIS change. The recent log is for *style*, not for emoji selection.
3. **Gitmoji selection** (only if the repo uses gitmoji). Pick the single best fit for the dominant change:
   - :sparkles: new feature / new file added for a feature
   - :bug: bug fix
   - :recycle: refactor (no behavior change)
   - :art: code structure / formatting / readability
   - :zap: performance
   - :fire: remove code or files
   - :truck: move / rename files
   - :memo: docs (README, comments, markdown)
   - :lipstick: UI / styling / theme
   - :wrench: configuration files (settings, configs, dotfiles tweaks)
   - :hammer: dev scripts / tooling
   - :arrow_up: dependency upgrades
   - :heavy_plus_sign: add a dependency
   - :heavy_minus_sign: remove a dependency
   - :lock: security
   - :rotating_light: lint/warning fixes
   - :white_check_mark: tests
   - :construction: WIP
   - :rewind: revert
   - :tada: initial commit / project setup
   Default to :wrench: ONLY for genuine config tweaks. For everything else, pick the matching emoji above.
4. **Subject — name the concrete change, not the file**:
   - Say WHAT changed (the thing added/removed/renamed/fixed), not just "update config" or "tweak settings". `add git-standup and orion cask` beats `update brewfile\

**Writing style for commit messages — keep it human and concise:**
- Write like a human developer, not a press release. Be direct and specific.
- Avoid AI-isms: don't use words like "enhance", "leverage", "crucial", "streamline", "comprehensive", "robust", "utilize", "facilitate", "foster", "delve", "landscape", "tapestry", "testament", "underscore", "pivotal", "garner", "showcase".
- Don't inflate importance. "Fix null check in parser" beats "Address critical issue in parsing infrastructure".
- No promotional tone, no vague superlatives ("significant improvement", "major enhancement").
- No rule-of-three padding. Don't force three items when one or two suffice.
- No negative parallelisms ("not just X, but Y").
- No filler phrases ("in order to", "it is important to note").
- Keep the subject line short (~50 chars). If a body is needed, use terse bullet points, not prose paragraphs.
- Prefer simple verbs: "fix", "add", "remove", "update", "rename", "move", "split", "drop" over fancy synonyms.

## Additional instructions

$ARGUMENTS
