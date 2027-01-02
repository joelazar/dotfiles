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
