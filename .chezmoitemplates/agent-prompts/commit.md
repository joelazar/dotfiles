---
description: Commit the current changes with a message in the repo's style
argument-hint: "[extra instructions]"
{{- if eq .agent "claude" }}
model: haiku
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git add:*), Bash(git commit:*)
disable-model-invocation: true
{{- end }}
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

{{ template "agent-prompts/commit-rules.md" }}
## Additional instructions

$ARGUMENTS
