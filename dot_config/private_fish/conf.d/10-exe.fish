# exe.dev helpers that need commands to run; the gateway endpoints are plain
# env vars in .chezmoidata/env.yaml.

# The box's own public hostname, for `--preview`-style workflows.
if test -r /etc/hostname
    set -gx EXE_VM (cat /etc/hostname)
    set -gx EXE_URL "https://$EXE_VM.exe.xyz"
end

# Tab-complete VM names from the exe.dev lobby.
complete -c ssh -fa '(ssh exe.dev ls --json 2>/dev/null | jq -r ".vms[].ssh_dest")'
complete -c scp -fa '(ssh exe.dev ls --json 2>/dev/null | jq -r ".vms[].ssh_dest")'
