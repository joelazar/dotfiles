#!/usr/bin/env bash
# Claude Code status line, mirroring pi's footer:
# [model] dir (branch +ins -del ?untracked) | % of auto-compact window (tokens used) | cost
set -euo pipefail

input=$(cat)

model=$(jq -r '.model.display_name // "?"' <<<"$input")
dir=$(jq -r '.workspace.current_dir // .cwd // ""' <<<"$input")
pct=$(jq -r '.context_window.used_percentage // 0' <<<"$input" | cut -d. -f1)
used_k=$(jq -r '(.context_window.total_input_tokens // 0) / 1000 | floor' <<<"$input")
cost=$(jq -r '.cost.total_cost_usd // empty' <<<"$input")

git_summary() {
  local repo=$1 branch ins del untracked parts=()
  git -C "$repo" rev-parse --is-inside-work-tree &>/dev/null || return 0
  branch=$(git -C "$repo" --no-optional-locks branch --show-current 2>/dev/null || true)
  [[ -n "$branch" ]] || branch=$(git -C "$repo" --no-optional-locks rev-parse --short HEAD 2>/dev/null || echo "?")
  read -r ins del < <(git -C "$repo" --no-optional-locks diff HEAD --numstat 2>/dev/null |
    awk '{a += $1; d += $2} END {print a + 0, d + 0}')
  untracked=$(git -C "$repo" --no-optional-locks ls-files --others --exclude-standard 2>/dev/null | wc -l | tr -d ' ')
  parts+=("$branch")
  ((ins > 0)) && parts+=("+$ins")
  ((del > 0)) && parts+=("-$del")
  ((untracked > 0)) && parts+=("?$untracked")
  printf ' (%s)' "${parts[*]}"
}

out="[$model] ${dir/#"$HOME"/\~}"
[[ -n "$dir" ]] && out+=$(git_summary "$dir")
out+=" | ${pct}% ctx (${used_k}k)"
[[ -n "$cost" ]] && out+=$(printf ' | $%.2f' "$cost")

printf '%s\n' "$out"
