function brew --description 'brew, logging package changes to brew-history'
    command brew $argv
    set -l brew_status $status

    switch "$argv[1]"
        case install reinstall upgrade uninstall remove rm autoremove
            command -q brew-history; and brew-history record
    end

    return $brew_status
end
