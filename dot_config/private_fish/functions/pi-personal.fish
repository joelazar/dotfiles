# pi whose claude-code provider (and any claude it spawns) uses the personal account.
# pi's own anthropic/* login in ~/.pi/agent/auth.json is not affected.
function pi-personal --description "pi with Claude Code on the personal account"
    CLAUDE_CONFIG_DIR=$HOME/.claude-personal ~/.local/bin/pi $argv
end
