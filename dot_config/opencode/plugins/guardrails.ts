// Shell gate from pi's guardrails config (~/.pi/agent/extensions/guardrails.json), so pi, Claude Code
// (dot_claude/hooks/executable_guardrails.mjs) and OpenCode share one rule set:
// - permissionGate.autoDenyPatterns deny, allowedPatterns skip the gate, patterns ask
// - noAccess policy paths named in a shell command deny (glob-like arguments ask), since the read/edit
//   permission rules in opencode.jsonc only cover the file tools
// The config is re-read when it changes. Errors fail open, like the Claude hook; opencode.jsonc policies
// still hard-deny the catastrophic rm commands.
//
// The permission hook only receives the scanner's split subcommands, but the regexes are written for whole
// commands (pipes, `env | cut`, `curl | sh`). The shell hook runs first and sees the full command, so it's
// remembered briefly and matched back to the subcommands. rtk's plugin (plugins/rtk.ts, installed by
// rtk itself) may already have rewritten it, so the match ignores `rtk ` prefixes; the regexes are
// unanchored for the commands rtk wraps.
import { readFileSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { isAbsolute, join, normalize } from "node:path"

const CONFIG = process.env.GUARDRAILS_CONFIG ?? join(homedir(), ".pi/agent/extensions/guardrails.json")
const HOME = homedir()
const RECENT_MS = 60_000
const RECENT_MAX = 32

type Pattern = { pattern: string; regex?: boolean; description?: string }
type Rule = {
  enabled?: boolean
  protection?: string
  blockMessage?: string
  patterns?: Pattern[]
  allowedPatterns?: Pattern[]
}
type Compiled = { test: (s: string) => boolean; description: string }
type PathRule = { deny: RegExp[]; allow: Compiled[]; message: string }
type Gate = { deny: Compiled[]; allow: Compiled[]; ask: Compiled[]; paths: PathRule[] }

let cached: { mtimeMs: number; gate: Gate | null } | undefined

function compile(p: Pattern): Compiled {
  const description = p.description ?? p.pattern
  if (!p.regex) return { test: (s) => s.includes(p.pattern), description }
  try {
    const re = new RegExp(p.pattern)
    return { test: (s) => re.test(s), description }
  } catch (err) {
    console.error(`guardrails: invalid regex skipped (${description}): ${(err as Error).message}`)
    return { test: () => false, description }
  }
}

// pi glob semantics: `**` spans directories, `*` and `?` stay inside one segment, `~` is home.
// Patterns without a leading `/` or `~` match at any depth.
function globToRegExp(glob: string): RegExp {
  let g = glob.startsWith("~/") ? HOME + glob.slice(1) : glob
  const anchored = g.startsWith("/")
  if (g.startsWith("**/")) g = g.slice(3)
  let out = ""
  for (let i = 0; i < g.length; i++) {
    const c = g[i]
    if (c === "*" && g[i + 1] === "*") {
      if (g[i + 2] === "/") {
        out += "(?:.*/)?"
        i += 2
      } else {
        out += ".*"
        i += 1
      }
    } else if (c === "*") out += "[^/]*"
    else if (c === "?") out += "[^/]"
    else out += c.replace(/[.+^${}()|[\]\\]/g, "\\$&")
  }
  return new RegExp(anchored ? `^${out}$` : `(?:^|/)${out}$`)
}

function compilePath(p: Pattern): Compiled {
  if (p.regex) return compile(p)
  const re = globToRegExp(p.pattern)
  return { test: (s) => re.test(s), description: p.pattern }
}

function loadGate(): Gate | null {
  let mtimeMs: number
  try {
    mtimeMs = statSync(CONFIG).mtimeMs
  } catch {
    return null
  }
  if (cached?.mtimeMs === mtimeMs) return cached.gate
  let gate: Gate | null = null
  try {
    const config = JSON.parse(readFileSync(CONFIG, "utf8"))
    if (config.enabled !== false) {
      const pg = config.features?.permissionGate === false ? {} : (config.permissionGate ?? {})
      const rules: Rule[] = config.features?.policies === false ? [] : (config.policies?.rules ?? [])
      gate = {
        deny: (pg.autoDenyPatterns ?? []).map(compile),
        allow: (pg.allowedPatterns ?? []).map(compile),
        ask: pg.requireConfirmation === false ? [] : (pg.patterns ?? []).map(compile),
        paths: rules
          .filter((r) => r.enabled !== false && r.protection === "noAccess")
          .map((r) => ({
            deny: (r.patterns ?? []).filter((p) => !p.regex).map((p) => globToRegExp(p.pattern)),
            allow: (r.allowedPatterns ?? []).map(compilePath),
            message: r.blockMessage ?? "Accessing {file} is not allowed.",
          })),
      }
    }
  } catch (err) {
    console.error(`guardrails: cannot read ${CONFIG}: ${(err as Error).message}`)
  }
  cached = { mtimeMs, gate }
  return gate
}

const squash = (s: string) => s.replace(/(^|[\s;&|(])rtk\s+/g, "$1").replace(/\s+/g, " ").trim()

// Path-like arguments (containing `/` or starting with `.`), quotes stripped, `~`/$HOME expanded.
function pathTokens(command: string, cwd: string): { path: string; glob: boolean }[] {
  const tokens = command.match(/"[^"]*"|'[^']*'|[^\s;&|<>()`]+/g) ?? []
  const out: { path: string; glob: boolean }[] = []
  for (let raw of tokens) {
    raw = raw.replace(/^['"]|['"]$/g, "").replace(/^[\w-]*=/, "")
    if (!raw || raw.startsWith("-") || /^[a-z][\w+.-]*:\/\//i.test(raw)) continue
    let t = raw.replace(/^(\$\{HOME\}|\$HOME)(?=\/|$)/, HOME).replace(/^~(?=\/|$)/, HOME)
    // Bare words are usually search terms or subcommands (`rg id_rsa`), not paths.
    if (!t.includes("/") && !t.startsWith(".")) continue
    if (!isAbsolute(t)) t = join(cwd, t)
    out.push({ path: normalize(t), glob: /[*?[]/.test(raw) })
  }
  return out
}

type Verdict = { effect: "deny" | "ask"; message: string } | null

function judge(gate: Gate, commands: string[], cwd: string | undefined): Verdict {
  for (const command of commands) {
    const denied = gate.deny.find((p) => p.test(command))
    if (denied) return { effect: "deny", message: `Guardrails blocked this command: ${denied.description}` }
  }
  for (const command of commands) {
    for (const { path, glob } of pathTokens(command, cwd ?? HOME)) {
      for (const rule of gate.paths) {
        if (!rule.deny.some((re) => re.test(path))) continue
        if (rule.allow.some((p) => p.test(path) || p.test(path.replace(HOME, "~")))) continue
        const message = rule.message.replace("{file}", path.replace(HOME, "~"))
        return { effect: glob ? "ask" : "deny", message: glob ? `Guardrails: this glob may touch protected files. ${message}` : message }
      }
    }
  }
  for (const command of commands) {
    if (gate.allow.some((p) => p.test(command))) continue
    const risky = gate.ask.find((p) => p.test(command))
    if (risky) return { effect: "ask", message: `Guardrails: ${risky.description}` }
  }
  return null
}

export default {
  id: "joe.guardrails",
  async setup(ctx: any) {
    const recent: { command: string; squashed: string; cwd: string; at: number }[] = []

    await ctx.shell.hook("create.before", (event: { command: string; cwd: string }) => {
      const now = Date.now()
      while (recent.length && (recent.length >= RECENT_MAX || now - recent[0].at > RECENT_MS)) recent.shift()
      recent.push({ command: event.command, squashed: squash(event.command), cwd: event.cwd, at: now })
    })

    await ctx.permission.hook("evaluate", (event: any) => {
      if (event.action !== "shell" || event.effect === "deny") return
      try {
        const gate = loadGate()
        if (!gate) return
        const parts: string[] = (event.resources ?? []).filter((r: unknown) => typeof r === "string")
        if (!parts.length) return
        const wanted = parts.map(squash)
        const full = [...recent].reverse().find((r) => wanted.every((w) => r.squashed.includes(w)))
        // Without the full command, check each subcommand on its own and all of them joined.
        const commands = full ? [full.command] : [...parts, parts.join(" ; ")]
        const verdict = judge(gate, commands, full?.cwd)
        if (!verdict) return
        if (verdict.effect === "deny" || event.effect === "allow") event.effect = verdict.effect
        event.message = verdict.message
      } catch (err) {
        console.error(`guardrails: ${(err as Error).message}`)
      }
    })
  },
}
