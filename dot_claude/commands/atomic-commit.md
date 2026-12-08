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

Each atomic commit contains exactly ONE logical change (one feature, fix, refactor or config change), does not break the build on its own, and comes in a logical order (infrastructure/config first, then features, then cleanup).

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

Do nothing besides resetting, staging and committing. At the end, reply with `git log --oneline` of the new commits only.

## Additional instructions

$ARGUMENTS
