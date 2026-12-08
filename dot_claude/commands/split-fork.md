---
description: Fork this session into a new Claude Code process in a Rex tab or split
argument-hint: [tab|split]
model: haiku
allowed-tools: Bash(claude-rex fork:*)
disable-model-invocation: true
---

!`claude-rex fork "${CLAUDE_SESSION_ID}" $ARGUMENTS`

Repeat the line above verbatim and nothing else.
