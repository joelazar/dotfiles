# joelazar's dotfiles

My personal setup, managed with [chezmoi](https://www.chezmoi.io/)

> [!WARNING]
> Please don't install this. It assumes my accounts, my paths and some private repos, and it will overwrite your config and set my name as your git identity. Read through it and copy the bits you like.

## Where to look

| If you're curious about                                      | Look at                                                                                |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Fish                                                         | [`dot_config/private_fish/`](dot_config/private_fish/)                                 |
| Rex, my main terminal                                        | [`dot_config/rex/init.lua.tmpl`](dot_config/rex/init.lua.tmpl)                         |
| Ghostty                                                      | [`dot_config/ghostty/config`](dot_config/ghostty/config)                               |
| Starship prompt                                              | [`dot_config/starship.toml`](dot_config/starship.toml)                                 |
| Television pickers for git, Docker, Kubernetes, AWS and more | [`dot_config/television/cable/`](dot_config/television/cable/)                         |
| Yazi file manager                                            | [`dot_config/yazi/`](dot_config/yazi/)                                                 |
| Lazygit and gh-dash                                          | [`lazygit`](dot_config/lazygit/config.yml), [`gh-dash`](dot_config/gh-dash/config.yml) |
| AeroSpace window management                                  | [`aerospace.toml`](dot_config/aerospace/aerospace.toml)                                |
| Karabiner key remapping                                      | [`dot_config/private_karabiner/`](dot_config/private_karabiner/)                       |
| macOS defaults and setup scripts                             | [`.chezmoiscripts/`](.chezmoiscripts/)                                                 |
| Everything I install with Homebrew                           | [`Brewfile`](Brewfile)                                                                 |

Neovim has its own repo: [nvim-config](https://github.com/joelazar/nvim-config). Almost everything uses Catppuccin Mocha and Maple Mono.

## Coding agents

I mostly use [OpenCode](https://opencode.ai), configured in [`dot_config/opencode/`](dot_config/opencode/).

I also keep [pi](https://github.com/earendil-works/pi-mono) for scripted one-shot jobs and on the Linux boxes, configured in [`dot_pi/private_agent/`](dot_pi/private_agent/). The packages I load are listed in [`pi.yaml`](.chezmoidata/pi.yaml), and many of them are mine:

- [pi-extensions](https://github.com/joelazar/pi-extensions), my collection of pi extensions
- [pi-lazygit](https://github.com/joelazar/pi-lazygit), [pi-nvim](https://github.com/joelazar/pi-nvim) and [pi-tuicr](https://github.com/joelazar/pi-tuicr), which open those tools from a session
- [pi-copy-block](https://github.com/joelazar/pi-copy-block), which copies a code block from the last replies

My [skills](https://github.com/joelazar/skills) are in a separate repo. There is also config here for [Claude Code](dot_claude/), [Codex](dot_codex/) and [Antigravity](dot_gemini/).

The [guardrails config](dot_pi/private_agent/extensions/guardrails.json.tmpl) may be worth a look if you run agents on your own machine. It covers which files they can't read and which commands need my approval.

## Scripts

These are in [`private_dot_local/bin/`](private_dot_local/bin/). A few that might be useful elsewhere:

| Script                                                          | What it does                                    |
| --------------------------------------------------------------- | ----------------------------------------------- |
| [`git-wt`](private_dot_local/bin/executable_git-wt)             | Creates a git worktree in a predictable place   |
| [`git-sync`](private_dot_local/bin/executable_git-sync)         | Fetches and fast-forwards repos and submodules  |
| [`git-pr`](private_dot_local/bin/executable_git-pr)             | Fills in a pull request, then lets me review it |
| [`wtfport`](private_dot_local/bin/executable_wtfport)           | Shows what is using a port and can kill it      |
| [`untilfail`](private_dot_local/bin/executable_untilfail)       | Repeats a command until it fails                |
| [`transcribe`](private_dot_local/bin/executable_transcribe)     | Transcribes audio locally                       |
| [`brew-history`](private_dot_local/bin/executable_brew-history) | Logs Homebrew installs, upgrades and removals   |

## One repo, three kinds of machine

[`.chezmoi.toml.tmpl`](.chezmoi.toml.tmpl) picks a profile: `mac`, `deck` or `exe`. Templates use it to change their content, and [`.chezmoiignore`](.chezmoiignore) skips files a machine doesn't need. The Linux machines get a much smaller setup.

## Thanks

Some of the early setup came from [alrra/dotfiles](https://github.com/alrra/dotfiles). My pi setup builds on work by [Mario Zechner](https://github.com/badlogic), [Armin Ronacher](https://github.com/mitsuhiko) and [Aliou Diallo](https://github.com/aliou).

## License

[MIT](LICENSE)
