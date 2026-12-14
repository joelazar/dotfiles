# Instructions

## Common operations

```bash
chezmoi diff             # preview changes
chezmoi apply <target>   # apply individual files, never all at once
```

Always apply changed targets after editing, edits in this source directory have no effect on the live system until applied.

## Structure

This repo root is the chezmoi source directory. Map a live path to its source with `chezmoi source-path <target>`; if it says "not managed", run `readlink` on the path, since these live in other repos:

- `~/.pi/agent/AGENTS.md`, `~/.claude/CLAUDE.md`, `~/Code/AGENTS.md` -> `~/Code/joelazar/agents-md/files/` (`pi.md`, `claude.md`, `code.md`; edit there, symlinks reject `sed -i`)
- `~/.agents/skills`, `~/.claude/skills` -> `~/Code/joelazar/skills`
- `~/.config/nvim` -> `~/Code/joelazar/nvim-config`
- pi extensions (commit, split-fork, subq, sandbox, ...) -> `~/Code/joelazar/pi-extensions/extensions/<name>/`; Claude Code provider -> `~/Code/joelazar/pi-claude-code`

## Profiles

The same source serves three machines through `.profile` (`mac`, `exe`, `deck`), computed in `.chezmoi.toml.tmpl`:

- Branch per-machine content with `{{ if eq .profile "mac" }}`; Linux-only files go in the `mac` block of `.chezmoiignore`, Mac-only ones in its Linux block.
- Scripts for one profile wrap their whole body in an `if`, so they render empty elsewhere and chezmoi skips them.
- Values shared across files live in `.chezmoidata/` (shell env, pi models and packages); edit them there, not in the rendered files.
- Check a render for another profile with `chezmoi execute-template` and a config whose `[data]` sets `profile`.

## Shell scripts

- Bash with error handling and descriptive function names
- Source `scripts/utils` for color/style helpers; use `gum` for prompts and spinners, with plain fallbacks
- Validate with `bash -n` and `shellcheck` before finishing
