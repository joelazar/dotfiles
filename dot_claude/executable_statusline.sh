#!/usr/bin/env bash
# Claude Code status line: model | dir (branch) | % of auto-compact window (tokens used)
set -euo pipefail

input=$(cat)

model=$(jq -r '.model.display_name // "?"' <<<"$input")
dir=$(jq -r '.workspace.current_dir // .cwd // ""' <<<"$input")
pct=$(jq -r '.context_window.used_percentage // 0' <<<"$input" | cut -d. -f1)
used_k=$(jq -r '(.context_window.total_input_tokens // 0) / 1000 | floor' <<<"$input")

branch=""
if [[ -n "$dir" ]] && git -C "$dir" rev-parse --is-inside-work-tree &>/dev/null; then
  branch=$(git -C "$dir" --no-optional-locks branch --show-current 2>/dev/null || true)
fi

dir_name="${dir/#"$HOME"/\~}"
out="[$model] $dir_name"
[[ -n "$branch" ]] && out+=" ($branch)"
out+=" | ${pct}% ctx (${used_k}k)"

printf '%s\n' "$out"
