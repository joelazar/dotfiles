---
description: Review a diff in tuicr in a Rex tab, then address the comments
argument-hint: [tuicr args, e.g. -w | -r main..HEAD | pr 123]
allowed-tools: Bash(claude-rex tuicr:*), Bash(git symbolic-ref:*), Bash(git rev-parse:*)
disable-model-invocation: true
---

tuicr arguments: `$ARGUMENTS`

1. If the arguments are empty, ask Joe with AskUserQuestion what to review:
   - "Uncommitted changes": `-w`
   - "Branch vs base (+ uncommitted)": `-r <base>..HEAD -w`, where base is `git symbolic-ref --short refs/remotes/origin/HEAD`, else the first of origin/main, origin/master, main, master that exists and is not the current branch
   - "Last commit": `-r HEAD~1..HEAD`
   - "Every tracked file": `-A`

   An "Other" answer is a revset (`-r <revset>`) or a pull request (`pr <number|url>`).
2. Run `claude-rex tuicr <args>` with Bash and `run_in_background: true`. It opens tuicr in a new Rex tab and exits when Joe closes it. Wait for it to finish; do nothing else meanwhile.
3. Its output lists the comments Joe left in that review. If there are none, say so and stop. Otherwise address every comment, then reply with one line per comment number saying what changed.
