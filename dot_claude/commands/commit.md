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
- Recent commit subjects, for format (casing, tense, prefix/gitmoji usage):
!`git log --no-merges -20 --pretty=format:%s`

## Task

Create a single git commit.

1. No changes at all: reply "No changes to commit" and stop.
2. Only untracked files (`??`): list them, tell Joe to `git add` the ones to commit, and stop.
3. Something is staged: the message describes only the staged changes, and nothing else gets staged; Joe staged that subset on purpose.
4. Nothing staged: run `git add -A`, and the message describes everything.
5. Commit with `git commit -m "<subject>"`, adding `-m "<body>"` when there is a body.
6. Reply with only the short hash and the full commit message. Use no other tools.

## Commit message

Match the subject format of the recent subjects above: gitmoji, conventional commits or plain, plus capitalization, tense, scope style and length. Don't introduce gitmoji to a repo that doesn't use it.

If the repo uses gitmoji, choose the emoji from this change, not from the log; copying the most frequent one mislabels most commits. Pick the best fit for the dominant change:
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

:wrench: is for config tweaks only; other changes get their own emoji from the list.

The subject names what changed, not which file: `add git-standup and orion cask` beats `update brewfile`.

Write like a developer, not a press release:
- Plain verbs ("fix", "add", "remove", "rename", "move", "split", "drop"), not "enhance", "leverage", "streamline", "robust", "utilize", "comprehensive" and the like.
- No inflated importance, superlatives, filler ("in order to") or "not just X, but Y".
- Subject around 50 chars. A body, when needed, is terse bullets.

## Additional instructions

$ARGUMENTS
