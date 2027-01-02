---
description: Split uncommitted changes into atomic commits, or restructure the branch's commits
argument-hint: "[extra instructions]"
{{- if eq .agent "claude" }}
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git add:*), Bash(git commit:*), Bash(git reset:*), Bash(git apply:*), Bash(git rev-parse:*), Bash(git symbolic-ref:*)
disable-model-invocation: true
{{- end }}
---

## Context

- Branch: !`git branch --show-current`
- Status: !`git status --short`
- Uncommitted diff (staged and unstaged):
!`git diff HEAD | head -c 120000`
- Recent commit subjects, for style reference (casing, tense, prefix/gitmoji usage):
!`git log --no-merges -20 --pretty=format:%s`

## Task

Each atomic commit contains one logical change (one feature, fix, refactor or config change), does not break the build on its own, and comes in a logical order (infrastructure/config first, then features, then cleanup).

**Mode 1, uncommitted changes exist** (the diff above is not empty): split them into atomic commits.

1. Identify the distinct logical changes in the diff.
2. For each one, in order: stage only its files with `git add <files>`, then commit.

**Mode 2, the working tree is clean**: restructure the commits on this branch.

1. Find the base: `main`, else `master`. Stop if neither exists, or if the current branch is the base.
2. Read `git log <base>..HEAD --pretty=format:'%H %s'` and `git diff <base>...HEAD`. Stop if there are no commits ahead of the base.
3. Identify the distinct logical changes across all commits (they may differ from the current commits).
4. `git reset --soft <base>`, then `git reset HEAD` to unstage everything.
5. For each logical change, in order: stage only its changes, then commit.

**A file whose hunks belong to different commits:** `git add -p` is interactive and does not work here. Write the hunks for this commit to a patch file under `$TMPDIR` and stage them with `git apply --cached <patch>`.

{{ template "agent-prompts/commit-rules.md" }}
Do nothing besides resetting, staging and committing. At the end, reply with `git log --oneline` of the new commits only.

## Additional instructions

$ARGUMENTS
