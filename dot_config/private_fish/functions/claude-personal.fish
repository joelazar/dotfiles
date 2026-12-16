# Claude Code on the personal account. Plain `claude` stays on the work account in ~/.claude.
function claude-personal --description "Claude Code on the personal account"
    CLAUDE_CONFIG_DIR=$HOME/.claude-personal command claude $argv
end
