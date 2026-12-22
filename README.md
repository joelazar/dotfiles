# [joelazar](https://github.com/joelazar)'s dotfiles 🚀

## Screenshots 🖼️

### [Wallpaper](https://unsplash.com/photos/hot-air-balloons-during-daytime-JiLTJODH5j4) + [Raycast](https://www.raycast.com/) 🖌️

![joedotfiles - wallpaper+raycast](https://github.com/user-attachments/assets/d6a13e1c-9266-407d-9342-976b9ec99e40)

### Neovim with [my custom config](https://github.com/joelazar/nvim-config) 📝

![joedotfiles - neovim](https://github.com/user-attachments/assets/b1f074d8-afb9-46eb-a75d-6d7e9837b565)

### [Eza](https://github.com/eza-community/eza) + [fzf](https://github.com/junegunn/fzf) 📂🔍

![joedotfiles - eza+fzf](https://github.com/user-attachments/assets/9f991e04-a29d-411d-a88e-b039e4b69179)

### [Lazygit](https://github.com/jesseduffield/lazygit) 🦥🌱

![joedotfiles - lazygit](https://github.com/user-attachments/assets/45fbe8ec-f124-4c64-9a17-64123076993f)

### [Zen browser](https://zen-browser.app/) 🧘‍♀️

![joedotfiles - zen](https://github.com/user-attachments/assets/bdd31b4c-c3e2-4267-8675-871ec7266585)

---

## Overview 🧰

This repo is the source of truth for my macOS setup, and for the two Linux boxes I mostly run pi on: exe.dev devboxes and a Steam Deck.

I use [chezmoi](https://www.chezmoi.io/) to manage shell config, editor settings, package installs, macOS defaults, AI tooling, and a pile of small workflow tweaks that are easy to forget until you lose them. The point is simple: I should be able to set up a new machine, run `chezmoi apply`, and get back to work without rebuilding my environment from memory.

A few quick facts:

- **Platforms:** macOS, plus Linux profiles for exe.dev and the Steam Deck (see [Linux boxes](#linux-boxes-))
- **Dotfile manager:** [chezmoi](https://www.chezmoi.io/)
- **Bootstrap path:** [`bootstrap.sh`](bootstrap.sh)
- **First-run automation:** [`run_once_install_packages.sh.tmpl`](.chezmoiscripts/run_once_install_packages.sh.tmpl), [`run_once_settings.sh.tmpl`](.chezmoiscripts/run_once_settings.sh.tmpl), plus `run_onchange_*` scripts for cloning my repos to `~/Code/joelazar` ([`run_onchange_before_clone-repos.sh.tmpl`](.chezmoiscripts/run_onchange_before_clone-repos.sh.tmpl)), default apps, CleanShot, and `pmset` sudoers
- **Theme:** Catppuccin Mocha across most of the stack
- **Fonts:** Maple Mono / Maple Mono NF

---

## What lives here 📁

| Path                                               | What it contains                                                                                                              |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [`dot_config/`](dot_config/)                       | App and CLI configuration for tools like Fish, Ghostty, Yazi, Television, Starship, Mise, Lazygit, pgcli, Wireshark, and more |
| [`dot_pi/`](dot_pi/)                               | Pi agent configuration, prompts, themes, skills, and extension config                                                         |
| [`dot_claude/`](dot_claude/)                       | Claude Code configuration                                                                                                     |
| [`dot_claude-personal/`](dot_claude-personal/)     | Claude Code configuration for the personal account                                                                            |
| [`dot_codex/`](dot_codex/)                         | Codex settings, merged into the app-owned `config.toml`                                                                       |
| [`dot_gemini/`](dot_gemini/)                       | Antigravity CLI (`agy`) settings, merged into the app-owned file                                                              |
| [`private_dot_local/bin/`](private_dot_local/bin/) | Personal utility scripts                                                                                                      |
| [`scripts/`](scripts/)                             | Shared helper scripts used by install/setup flows                                                                             |
| [`Brewfile`](Brewfile)                             | Homebrew packages, casks, and npm globals                                                                                     |

---

## Highlights ✨

### Shell and terminal 🐚

My day-to-day shell is Fish, with config in [`dot_config/private_fish/`](dot_config/private_fish/).

That setup includes:

- vi-style key bindings
- [Starship](https://starship.rs/) prompt with `mise`, `sudo`, and Yazi indicators via [`dot_config/starship.toml`](dot_config/starship.toml)
- [Atuin](https://github.com/atuinsh/atuin) for history
- [Zoxide](https://github.com/ajeetdsouza/zoxide) for smarter directory jumping
- [Mise](https://mise.jdx.dev/) for runtime management via [`dot_config/mise/config.toml.tmpl`](dot_config/mise/config.toml.tmpl)
- [Television](https://github.com/alexpasmantier/television) shell integration so `Ctrl+T` opens context-aware pickers instead of a generic file list

The terminal is [Ghostty](https://ghostty.org/), configured in [`dot_config/ghostty/config`](dot_config/ghostty/config). It uses Catppuccin Mocha, Maple Mono NF, split navigation shortcuts, a huge scrollback buffer, and keybinds to dump the scrollback into an editor or the browser.

### Editors ✍️

I mostly use Neovim.

Neovim lives in a separate repo: [joelazar/nvim-config](https://github.com/joelazar/nvim-config). [`run_onchange_before_clone-repos.sh.tmpl`](.chezmoiscripts/run_onchange_before_clone-repos.sh.tmpl) clones it to `~/Code/joelazar/nvim-config`, and chezmoi symlinks `~/.config/nvim` to that checkout.

### Search, navigation, and file management 🔎

A lot of this setup is about moving around quickly:

- [Yazi](https://yazi-rs.github.io/) for file management via [`dot_config/yazi/`](dot_config/yazi/)
- [fzf](https://github.com/junegunn/fzf), [fd](https://github.com/sharkdp/fd), and [ripgrep](https://github.com/BurntSushi/ripgrep) for fast terminal navigation
- [Eza](https://github.com/eza-community/eza) for directory listings via [`dot_config/eza/`](dot_config/eza/)
- [Television](https://github.com/alexpasmantier/television) with **65 channels** in [`dot_config/television/cable/`](dot_config/television/cable/)

Those Television channels cover far more than files. There are pickers for git branches, worktrees, diffs, repositories, Docker and Kubernetes resources, AWS resources, ports, launchd services, recent files, markdown search, and more.

### Git and GitHub workflow 🌿

Git tooling is a big part of this repo:

- [Lazygit](https://github.com/jesseduffield/lazygit) config in [`dot_config/lazygit/config.yml`](dot_config/lazygit/config.yml)
- [gh-dash](https://github.com/dlvhdr/gh-dash) config in [`dot_config/gh-dash/config.yml`](dot_config/gh-dash/config.yml)
- `delta` + `codediff.nvim` for readable diffs
- custom scripts for repo cleanup, submodule updates, and recursive repo management

The Lazygit setup includes custom PR commands, conventional commit helpers, GitHub shortcuts, Catppuccin Mocha styling, and delta-powered diff views.

### macOS workflow 🍎

This repo also handles the machine itself, not just terminal tools.

- [AeroSpace](https://github.com/nikitabobko/AeroSpace) tiling window manager config in [`dot_config/aerospace/aerospace.toml`](dot_config/aerospace/aerospace.toml)
- [Karabiner-Elements](https://karabiner-elements.pqrs.org/) keyboard remapping in [`dot_config/private_karabiner/`](dot_config/private_karabiner/), including a `disable_cmd_tab.json` profile
- macOS defaults and shell/editor bootstrapping in [`run_once_settings.sh.tmpl`](.chezmoiscripts/run_once_settings.sh.tmpl)
- launch agents in [`private_Library/LaunchAgents/`](private_Library/LaunchAgents/)
- app defaults, file associations, Dock behavior, keyboard repeat, Touch ID for `sudo`, and similar setup tasks

AeroSpace is set up with workspace assignments, vim-style focus movement, resize modes, and app launch shortcuts for tools I use constantly.

---

## AI and coding-agent setup 🤖

A lot of this repo is devoted to AI-assisted development. That part has grown quite a bit.

### Agent clients and configs 🛠️

This repo currently tracks config for:

- [Claude Code](https://docs.anthropic.com/en/docs/build-with-claude/claude-code) in [`dot_claude/`](dot_claude/), plus a personal account profile in [`dot_claude-personal/`](dot_claude-personal/)
- [Pi](https://github.com/earendil-works/pi-mono) in [`dot_pi/`](dot_pi/)
- [Codex](https://openai.com/codex/) settings in [`dot_codex/`](dot_codex/), merged into the live `config.toml` because the Codex app writes most of it (Mac only)
- [OpenCode](https://opencode.ai/) config in [`dot_config/opencode/`](dot_config/opencode/) (Mac, and exe.dev boxes through the LLM gateway)
- [Antigravity CLI](https://github.com/google-antigravity/antigravity-cli) (`agy`) settings in [`dot_gemini/antigravity-cli/`](dot_gemini/antigravity-cli/), merged into the live file so workspaces trusted from inside `agy` are kept (Mac only)
- [llama.cpp](https://github.com/ggml-org/llama.cpp) (`llama-server`) for local models in router mode (pi: `/llama`, `/model`), kept running by a launch agent; GGUFs live in `~/Models`, decision models in `~/Models/decision` (paths set in `presets.ini`), TTS models in `~/Models/voice`
- [oMLX](https://github.com/jundot/omlx) (DMG app, not Homebrew: the formula only builds the Metal kernels Qwen4 needs with full Xcode) serving MLX models from `~/Models/mlx` on `http://127.0.0.1:8000` (pi provider `omlx` in `models.json`, admin UI at `/admin`). Qwen4-35B-A3B runs as `mlx-community/Qwen4-35B-A3B-oQ4e-mtp` with DFlash (`RadixArk/Qwen4-35B-A3B-Dflash2` drafter), the n-gram table on SSD and 8-bit KV; those per-model settings live in oMLX's own `~/.omlx`, untracked

Claude Code, Codex and Antigravity are configured on the Mac only; the Linux profiles get pi, and exe.dev boxes also get OpenCode. Topgrade updates all of these agents (brew step) plus Pi's local packages.

### Pi agent 🥧

Pi is where most of the custom work happens.

The config in [`dot_pi/private_agent/`](dot_pi/private_agent/) includes:

- Catppuccin Mocha theme in [`dot_pi/private_agent/themes/`](dot_pi/private_agent/themes/)
- local model definitions in [`dot_pi/private_agent/models.json.tmpl`](dot_pi/private_agent/models.json.tmpl)
- guardrails for secrets, sensitive files, and permissions in [`dot_pi/private_agent/extensions/guardrails.json.tmpl`](dot_pi/private_agent/extensions/guardrails.json.tmpl)
- managed settings in [`dot_pi/private_agent/modify_settings.json.tmpl`](dot_pi/private_agent/modify_settings.json.tmpl), merged with the per-profile values and packages from [`.chezmoidata/pi.yaml`](.chezmoidata/pi.yaml)

Models cycle forward with `ctrl+space` via [`dot_pi/private_agent/keybindings.json`](dot_pi/private_agent/keybindings.json). The enabled set lives in `enabledModels` in the managed settings.

### Pi extensions 🧩

My extensions live in their own repos and are listed once in `piPackages` in [`.chezmoidata/pi.yaml`](.chezmoidata/pi.yaml). The Mac loads the `joelazar/*` ones from their checkouts under `~/Code`; the Linux boxes install everything over `git:` and skip the Mac-only entries.

[joelazar/pi-extensions](https://github.com/joelazar/pi-extensions) is the personal collection, loaded as a whole package: `anthropic-extra`, `ask-user`, `commit`, `editor-enhancements`, `export-md`, `footer`, `guardrails-classifier`, `pr-create` (Mac only), `redact`, `rtk`, `scoped-skills`, `session-name`, `session-recall`, `skill-autocomplete`, `skill-toggle`, `split-fork`, `subq`, `thinking-back`, and `web-tools`.

The other packages:

- [joelazar/pi-tuicr](https://github.com/joelazar/pi-tuicr), review the diff in tuicr and send the comments back to pi (Mac only)
- [joelazar/pi-lazygit](https://github.com/joelazar/pi-lazygit), open lazygit from inside a session
- [joelazar/pi-nvim](https://github.com/joelazar/pi-nvim), open Neovim from inside a session, landing on changed files
- [joelazar/pi-review](https://github.com/joelazar/pi-review), a `/review` and `/end-review` code review workflow
- [joelazar/pi-copy-block](https://github.com/joelazar/pi-copy-block), copy a code block out of the last reply
- [joelazar/pi-guardrails](https://github.com/joelazar/pi-guardrails), shared guardrails policies and shell gate
- [joelazar/pi-claude-code](https://github.com/joelazar/pi-claude-code) and `joelazar/pi-claude-code-use` (private), the Claude Code provider (Mac only)
- [dimk90/pi-context-view](https://github.com/dimk90/pi-context-view), show context-window usage

Only [`dot_pi/private_agent/extensions/guardrails.json.tmpl`](dot_pi/private_agent/extensions/guardrails.json.tmpl) stays here, since it configures the separate `pi-guardrails` package rather than an extension of mine.

### Agent skills 🎯

Skills live in a separate repo: [joelazar/skills](https://github.com/joelazar/skills).
The same clone script puts it in `~/Code/joelazar/skills`, and chezmoi symlinks `~/.agents/skills` to that checkout.
`~/.claude/skills` is a symlink to `~/.agents/skills`, so every agent reads the same library.

---

## Package management 📦

Packages are listed in the [`Brewfile`](Brewfile). On first apply, [`run_once_install_packages.sh.tmpl`](.chezmoiscripts/run_once_install_packages.sh.tmpl) takes care of the rest. That script installs the Homebrew bundle, UV tools, GitHub CLI plugins, and Yazi plugins.

Some notable pieces from the current setup:

- Node globals installed by Homebrew bundle `npm` entries: Pi, `gondolin`, `ccusage`, `defuddle`, `knap`, `npm-check`, `obsidian-headless`, and `browse` (`@opencode/browse`, wired into Claude, Claude Desktop, pi and OpenCode by `run_onchange_after_60-browse.sh.tmpl`)
- UV tools installed with extra dependencies: `ansible-core` (with `ansible` and `netaddr`), `pgcli` (with Catppuccin styling and `psycopg[binary]`), and `pylatexenc` for inline LaTeX rendering in Neovim
- GitHub CLI plugin `gh-stack` (`gh-dash` runs from my fork in `~/Code/joelazar/gh-dash`)
- Yazi plugins `toggle-pane`, `smart-filter`, `diff`, `git`, `ouch`, `smart-enter`, and `fr`
- Casks for the desktop side: Ghostty, Raycast, AeroSpace, Karabiner-Elements, 1Password, Obsidian, CleanShot, Claude, Codex, Antigravity CLI, and more

---

## Setup ⚡

### Fresh machine 🆕

If Homebrew and chezmoi are not installed yet, start with:

```sh
curl -sSL https://raw.githubusercontent.com/joelazar/dotfiles/main/bootstrap.sh | bash
```

Or clone locally and run:

```sh
git clone https://github.com/joelazar/dotfiles.git
cd dotfiles
./bootstrap.sh
```

### Existing chezmoi setup 🔧

If you already have Homebrew and chezmoi:

```sh
brew install chezmoi
chezmoi init https://github.com/joelazar/dotfiles.git
chezmoi apply
```

### First-time prompts 💬

During initialization, chezmoi asks for:

- git email
- git username
- the `gj` root for `git get`
- git email and username for work repositories (Mac only)

Those values come from [`.chezmoi.toml.tmpl`](.chezmoi.toml.tmpl). Each prompt has a default, which the Linux bootstrap takes with `--promptDefaults`.

### Important note ⚠️

This repo is the **chezmoi source directory**, not the live destination.

If you edit files here, you need to run:

```sh
chezmoi apply
```

Without that step, your real dotfiles under `$HOME` will not change.

---

## Linux boxes 🐧

The same source applies to Linux. [`.chezmoi.toml.tmpl`](.chezmoi.toml.tmpl) computes a `profile`: `mac` on macOS, `deck` on SteamOS, `exe` on any other Linux. The Linux boxes get pi, plain nvim, fish, yazi and a handful of CLI tools; [`.chezmoiignore`](.chezmoiignore) drops the rest.

| What | Where |
| --- | --- |
| Tools (nvim, fish, yazi, lazygit, starship, delta, bat, rg, fd, fzf, btop, ouch, kagi, mole) | mise, from [`dot_config/mise/config.toml.tmpl`](dot_config/mise/config.toml.tmpl), all under `$HOME` |
| Shell | bash stays the login shell and owns PATH ([`dot_bashrc.tmpl`](dot_bashrc.tmpl)); interactive shells `exec fish` |
| Shared environment variables | [`.chezmoidata/env.yaml`](.chezmoidata/env.yaml), rendered into both bash and fish |
| pi models and packages | [`.chezmoidata/pi.yaml`](.chezmoidata/pi.yaml): exe.dev gateway on `exe`, OpenRouter on `deck` |
| Tailscale (exe) | `tailscaled` on the host from Tailscale's apt repo, tagged `tag:rex-server`: no key expiry and no outbound tailnet access (see the ACL below) |
| Rex | `rex` in `~/.local/bin` (stable channel). exe: the personal server adds a `tailnet-serve` socket that Tailscale Serve publishes on `https://<host>.<tailnet>.ts.net`. Deck: Rex's built-in Tailscale node. Both are tagged `tag:rex-server`, so the ACL below keeps boxes out of each other's Rex |
| OpenCode (exe) | exeuntu's `opencode`, with [`dot_config/opencode/`](dot_config/opencode/) routing the `anthropic`, `openai` and `fireworks-ai` providers through the exe.dev LLM integration (`llm.int.exe.xyz`); no API keys on the box. On the `opencode` VM only, the background server runs as a systemd user unit on `127.0.0.1:4096`, and Tailscale Serve publishes it tailnet-only on `https://<host>.<tailnet>.ts.net:8443` for the mobile app (`opencode pair --url ...`) |
| exe system | apt (`jq`, `xz-utils`, `tailscale`), daily security updates, weekly `exeuntu update pi` and `exeuntu update opencode` |
| Deck system | 8G swap, GE-Proton as the global Steam Play tool, ProtonVPN WireGuard profiles from `~/.config/protonvpn/*.conf` |
| Updates | `update-host`: OS (SteamOS and flatpak, or apt), `chezmoi update`, `mise upgrade`, yazi plugins, Rex, pi (`pi update --all`, or on exe `exeuntu update pi` plus `pi update --extensions`), and on exe OpenCode, `mo clean` / `mo optimize` |

Setup scripts in [`.chezmoiscripts/`](.chezmoiscripts/) render empty for the profiles and hosts they don't belong to, and chezmoi skips empty scripts. On Linux the numbered `after_` scripts run in order: mise tools, fish plugins, yazi plugins, bat cache, Rex, OpenCode server (on the `opencode` VM only), pi. The ssh-agent, browse and Claude Personal app scripts are Mac-only; the rtk hook script also runs on exe, for OpenCode.

### Bootstrap

All a fresh box needs is `curl`:

```sh
curl -fsSL https://raw.githubusercontent.com/joelazar/dotfiles/main/bootstrap.sh | bash
```

It installs chezmoi into `~/.local/bin` and runs `chezmoi init --apply --promptDefaults joelazar`. Set `DOTFILES_BRANCH` to try a branch. On exe.dev, pass the same line as `--setup-script`, or paste it into a fresh box.

After the first apply:

1. Sign the box in to Tailscale: exe, open the link the system script prints (or `tailscale status --json | jq -r .AuthURL`); deck, the Rex script's link or `rex server tailscale login`.
2. On the Mac: `rex hosts add <host> https://<host>.<tailnet>.ts.net`.
3. `kagi auth` for web search (pi on the Deck, OpenCode on exe).
4. opencode VM only: `opencode pair --url https://<host>.<tailnet>.ts.net:8443` to connect the mobile app.
5. Deck only: `/login openrouter` in pi.

### Tailnet policy

This applies to exe boxes (host `tailscaled`) and the Deck (Rex's built-in node). Rex admits any caller the tailnet lets through (`--tailnet-allow-identified` on exe, `--tailscale-allow-tailnet-members` on the Deck), because a tagged node has no owner to match. The policy decides who that is: personal devices reach everything, and the tagged Rex servers can only answer.

```jsonc
"tagOwners": { "tag:rex-server": ["autogroup:admin"] },
"grants": [
    { "src": ["autogroup:member"], "dst": ["*"], "ip": ["*"] },
],
```

The tag is applied when the node first signs in, which also turns off key expiry. A node that joined untagged has to sign in again; it is offline until you open the link:

```sh
sudo tailscale up --hostname="$(hostname)" --operator="$USER" --advertise-tags=tag:rex-server --force-reauth
```

Setting the tag in the admin console (Machines → the node → Edit ACL tags) works too, but leaves the expiry as it was: also pick Disable key expiry there.

An exe box that used Rex's built-in node before has a second, stale device holding its name, so the new one is called `<host>-1`. Remove the old device in the admin console and rename the new one, then update the URL with `rex hosts`.

### Moving the Deck off dotfiles-steamdeck

Run these before the bootstrap. The old repo's Rex unit is not one `rex server install` wrote, so it refuses to replace it.

```sh
systemctl --user disable --now rex.service
rm ~/.config/systemd/user/rex.service
sudo /opt/tailscale/tailscale serve reset
sudo /opt/tailscale/tailscale logout
sudo systemctl disable --now tailscaled
sudo rm -rf /opt/tailscale /etc/atomic-update.conf.d/tailscale.conf ~/deck-tailscale
```

Then remove the old `steamdeck-joe` device in the Tailscale admin console, so Rex's node can take the name.

---

## Day-to-day maintenance 🔁

A few commands I use a lot:

```sh
chezmoi apply            # push source changes into the live home directory
chezmoi diff             # preview what will change
```

---

## Custom scripts 🧑‍💻

Most of the personal helpers live in [`private_dot_local/bin/`](private_dot_local/bin/).

| Script                                                                        | What it does                                                                                              |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`custom-update`](private_dot_local/bin/executable_custom-update)             | Interactive end-of-topgrade steps                                                                         |
| [`discord-summary`](private_dot_local/bin/executable_discord-summary)         | Dumps or summarizes recent messages from selected Discord channels (`-t 3d -s rex`)                       |
| [`fonttest`](private_dot_local/bin/executable_fonttest)                       | Checks terminal font rendering                                                                            |
| [`formatter`](private_dot_local/bin/executable_formatter)                     | Formats USB drives and SD cards with a `gum` UI                                                           |
| [`term-tab`](private_dot_local/bin/executable_term-tab)                       | Opens a new Rex or Ghostty tab in a directory, optionally with a command                                  |
| [`git-default-branch`](private_dot_local/bin/executable_git-default-branch)   | Prints origin's default branch; shared by the other git scripts                                           |
| [`git-get`](private_dot_local/bin/executable_git-get)                         | `git get <repo>`: clones into a `gj.root`-based directory layout                                          |
| [`git-moji`](private_dot_local/bin/executable_git-moji)                       | `git moji`: gitmoji commit picker built on `gum` (lazygit `ctrl+g`; conventional commits on `ctrl+v`)     |
| [`git-pr`](private_dot_local/bin/executable_git-pr)                           | `git pr`: fills in every PR field, then shows a review screen (lazygit `ctrl+r`)                          |
| [`git-sync`](private_dot_local/bin/executable_git-sync)                       | `git sync [--hard] [--submodules] [dir...]`: fetch and fast-forward repos and submodules (lazygit `U`)    |
| [`git-wt`](private_dot_local/bin/executable_git-wt)                           | `git wt <branch>`: worktree under the `gj` layout; fish `gwt` also cds into it                            |
| [`speak`](private_dot_local/bin/executable_speak)                             | `speak hello`: local text-to-speech (models in `~/Models/voice`), plays or writes a WAV                   |
| [`listen-later`](private_dot_local/bin/executable_listen-later)               | Turns an article, file, or text into a locally narrated Spotify episode                                   |
| [`pi`](private_dot_local/bin/executable_pi)                                   | Runs the Pi agent CLI through the mise-managed Node 26 runtime                                            |
| [`restic-backup`](private_dot_local/bin/executable_restic-backup)             | Backs up selected dotfiles and configs to `$RESTIC_REPOSITORY` via restic                                 |
| [`restic-maintain`](private_dot_local/bin/executable_restic-maintain)         | Prunes old snapshots from the restic backup repo                                                          |
| [`restic-mount`](private_dot_local/bin/executable_restic-mount)               | Mounts the restic repo to browse and copy files                                                           |
| [`switch-main-display`](private_dot_local/bin/executable_switch-main-display) | Changes the primary display on multi-monitor setups                                                       |
| [`toggle-lid-sleep`](private_dot_local/bin/executable_toggle-lid-sleep)       | Raycast script that toggles clamshell sleep                                                               |
| [`transcribe`](private_dot_local/bin/executable_transcribe)                   | Local audio transcription via Hex (Orukeet), optional markdown output, asks for the language if not given |
| [`untilfail`](private_dot_local/bin/executable_untilfail)                     | Repeats a command until it fails                                                                          |
| [`wtfport`](private_dot_local/bin/executable_wtfport)                         | Shows what is listening on a port and can kill it                                                         |

The restic scripts share [`private_dot_local/lib/restic-common.sh`](private_dot_local/lib/restic-common.sh). Shared shell helpers used by the setup scripts live in [`scripts/utils`](scripts/utils) and [`scripts/utils_install`](scripts/utils_install).

---

## Theming 🎨

Catppuccin Mocha is the common thread through most of the environment: Ghostty, Fish, Yazi, Television, Lazygit, Bat, Btop, Starship, Atuin, Eza, Delta, Fzf, Gh-Dash, and K9s all use it in one form or another.

Fonts are centered on Maple Mono and Maple Mono NF, including OpenType alternates like `cv02`, `cv05`, `cv61`, and `cv63`.

---

## Acknowledgements 🙏

Some helper functions and setup patterns were originally adapted from [alrra/dotfiles](https://github.com/alrra/dotfiles).

Parts of the Pi setup are also adapted from or inspired by work from:

| Author         | GitHub                                       | Contributions                                                                                     |
| -------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Mario Zechner  | [@badlogic](https://github.com/badlogic)     | Pi itself, plus extensions and skills adapted from the Pi ecosystem, such as `sandbox`            |
| Armin Ronacher | [@mitsuhiko](https://github.com/mitsuhiko)   | Extensions and skills adapted from `agent-stuff`, including `answer`, `context`, and `split-fork` |
| Aliou Diallo   | [@aliou](https://github.com/aliou)           | `pi-guardrails` package                                                                           |
| Nico Bailon    | [@nicobailon](https://github.com/nicobailon) | `visual-explainer` package                                                                        |

---

## License 📄

This repository is available under the [MIT license](LICENSE).
