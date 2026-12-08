#!/usr/bin/env node
// Claude Code PreToolUse hook for Bash: applies the permission gate from pi's
// guardrails config (~/.pi/agent/extensions/guardrails.json), so pi and Claude
// share one rule set. autoDenyPatterns deny, allowedPatterns skip the gate,
// patterns ask. pi-guardrails' structural built-in matchers (rm -rf, sudo, ...)
// are not ported; Claude's sandbox and auto mode cover those.
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const CONFIG = process.env.GUARDRAILS_CONFIG ?? join(homedir(), ".pi/agent/extensions/guardrails.json");

function compile(pattern) {
  if (!pattern.regex) return (s) => s.includes(pattern.pattern);
  try {
    const re = new RegExp(pattern.pattern);
    return (s) => re.test(s);
  } catch (err) {
    process.stderr.write(`guardrails: invalid regex skipped (${pattern.description ?? pattern.pattern}): ${err.message}\n`);
    return () => false;
  }
}

function firstMatch(command, patterns = []) {
  return patterns.find((p) => compile(p)(command));
}

function decide(decision, reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: decision, permissionDecisionReason: reason },
  }));
}

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0);
}
const command = input?.tool_input?.command;
if (typeof command !== "string" || !command) process.exit(0);

let config;
try {
  config = JSON.parse(readFileSync(CONFIG, "utf8"));
} catch (err) {
  process.stderr.write(`guardrails: cannot read ${CONFIG}: ${err.message}\n`);
  process.exit(0);
}
const gate = config.permissionGate ?? {};
if (config.enabled === false || config.features?.permissionGate === false) process.exit(0);

const denied = firstMatch(command, gate.autoDenyPatterns);
if (denied) {
  decide("deny", `Guardrails blocked this command: ${denied.description ?? denied.pattern}`);
  process.exit(0);
}
if (firstMatch(command, gate.allowedPatterns)) process.exit(0);

const risky = firstMatch(command, gate.patterns);
if (risky && gate.requireConfirmation !== false) {
  decide("ask", `Guardrails: ${risky.description ?? risky.pattern}`);
}
