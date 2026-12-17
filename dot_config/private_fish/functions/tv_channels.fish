function tv_channels --description 'Open the Television channel selector'
    # Key bindings run with fish's raw-ish shell tty modes (-icanon -echo
    # -icrnl, no ^Z/^\). Programs launched from tv actions (e.g. ssh) would
    # inherit them; ssh even copies them to the remote pty, which breaks echo.
    set -l saved_modes (stty -g)
    stty sane
    tv channels --inline
    stty $saved_modes
    commandline -f repaint
end
