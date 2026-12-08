---
description: Split uncommitted changes into atomic commits, or restructure the branch's commits
argument-hint: [extra instructions]
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git add:*), Bash(git commit:*), Bash(git reset:*), Bash(git apply:*), Bash(git rev-parse:*), Bash(git symbolic-ref:*)
disable-model-invocation: true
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

Do nothing besides resetting, staging and committing. At the end, reply with `git log --oneline` of the new commits only.

## Additional instructions

$ARGUMENTS
