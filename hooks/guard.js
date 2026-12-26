#!/usr/bin/env node
// Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
// DevCrew guard. Claude Code PreToolUse hook (Lock 2 of the three locks).
// Exit 2 = block the tool call; the message on stderr goes to Claude.
// Any other failure exits 0 (fail open) so a broken guard never stops your work.
// It is a speed bump, not a wall: also keep secrets out of the repo (hide-my-keys)
// and add permissions.deny rules for .env files in .claude/settings.json.
"use strict";

const fs = require("fs");
const path = require("path");

function block(msg) {
  process.stderr.write("DevCrew guard blocked this. " + msg + "\n");
  process.exit(2);
}

// --- 1. Files Claude should never read ---------------------------------------
const SAFE_ENV = /^\.env\.(example|sample|template|defaults|schema)$/i;
function isSecretFile(p) {
  if (!p || typeof p !== "string") return false;
  const base = path.basename(p.replace(/\\/g, "/"));
  if (SAFE_ENV.test(base)) return false;
  if (/^\.env(\..+)?$/i.test(base)) return true;                 // .env, .env.local, .env.production
  if (/\.(pem|key|p12|pfx|jks|keystore)$/i.test(base)) return true; // private keys and keystores
  if (/^id_(rsa|dsa|ecdsa|ed25519)$/i.test(base)) return true;     // SSH private keys
  if (/^(service-account|serviceAccount).*\.json$/i.test(base)) return true;
  return false;
}
const FILE_MSG = "That file holds real keys or passwords. Claude doesn't need to see the values: " +
  "read .env.example for the names, and ask the user to check or edit the real file themselves. (DevCrew: hide-my-keys)";

// --- 2. Dangerous shell commands ------------------------------------------
const READERS = "cat|less|more|head|tail|bat|strings|xxd|od|hexdump|grep|egrep|rg|ag|awk|sed|cut|sort|uniq|nl|tac|diff|base64|source|type|Get-Content|gc|curl|wget|scp|rsync|python3?|node|ruby|perl|php|openssl|jq";
const ENV_TOKEN = /(^|[\s"'=:\/(<])(\.env(\.(?!example\b|sample\b|template\b|defaults\b|schema\b)[A-Za-z0-9_.-]+)?|[^\s"']*\.(pem|p12|pfx)|id_(rsa|ed25519|ecdsa|dsa))(?=$|[\s"');|&>])/i;
// ".key" is also an everyday word in code (event.key, item.key), so those must pass.
// A word ending in .key counts as a key file when it has a folder, star or dash in it, has a
// usual key file name, is what a "show me this file" command opens, or really is a file here.
const KEY_FILE_NAME = /(^|[._])(server|client|private|priv|privkey|tls|ssl|ca|cert|root|host|localhost|domain|signing|secret|master|rsa|ec|jwt|com|net|org|io|dev|app|local)\.key$/i;
const SHOWS_A_FILE = /(^|[\s;&|(`$])(cat|less|more|head|tail|bat|strings|xxd|od|hexdump|base64|nl|tac|source|type|Get-Content|gc|openssl|scp)\b[^;&|"'()]*["']?$/i;
function readsKeyFile(cmd, cwd) {
  for (const m of cmd.matchAll(/[^\s"'()\[\]{}<>=!,;:|&`$]+\.key(?=$|[\s"');|&>])/gi)) {
    const word = m[0].replace(/\\\./g, "."); // a search for event\.key means event.key
    if (/[\/\\*~-]/.test(word) || KEY_FILE_NAME.test(word) || SHOWS_A_FILE.test(cmd.slice(0, m.index))) return true;
    try { if (fs.statSync(path.resolve(cwd || ".", word)).isFile()) return true; } catch (_) { /* no such file */ }
  }
  return false;
}
const DANGER = [
  [/\brm\s+(-[a-zA-Z]*r[a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*r|--recursive\s+--force|--force\s+--recursive)[a-zA-Z]*\s+(\/|~|\$HOME|\/\*|~\/\*|\*|\.\/\*|\.\.)(\s|$)/,
   "That rm -rf would delete a whole folder tree (root, home, or everything here). Delete the specific folder by name instead, and ask the user first."],
  [/\b(curl|wget|iwr|Invoke-WebRequest)\b[^|;&]*\|\s*(sudo\s+)?((sh|bash|zsh|iex|Invoke-Expression)\b|(python3?|node)\b(?!\s+(-c|-e|-p|--eval|--print|-m\s+json\.tool)\s))/i,
   "Piping a download straight into a shell runs code nobody has read. Download it, show the user what it is, and let them run it."],
  [/\bgit\s+push\b(?=[^;&|]*\s(--force|-f)(\s|$))(?![^;&|]*--force-with-lease)/,
   "Plain force push can wipe other people's commits. Use --force-with-lease, and only on your own branch, after asking the user."],
  [/\bchmod\s+(-R\s+)?0?777\b/, "chmod 777 lets anyone on the machine change these files. Give the smallest permission that works (like 755 or 644)."],
  [/\bmkfs(\.\w+)?\b|\bdd\s+[^;&|]*of=\/dev\//, "That command can erase a whole disk."],
  [/:\(\)\s*\{\s*:\s*\|\s*:\s*&\s*\}\s*;\s*:/, "That is a fork bomb; it freezes the machine."],
  [/\bdrop\s+(database|schema)\b/i, "Dropping a whole database or schema can't be undone. The user must run that themselves, after a tested backup (test-backups)."],
  [/\bsupabase\s+db\s+reset\b[^;&|]*--linked/, "That resets the linked (real) Supabase database. Reset only the local one, or have the user run it."],
  [/^\s*(printenv|env|set|Get-ChildItem\s+env:|gci\s+env:)\s*$/i, "Printing every environment variable would show secret keys in the chat. Check one named, non-secret variable instead."],
];

// --- 3. Text that looks like a real secret ---------------------------------
const SECRET_PATTERNS = [
  ["AWS access key", /\b(AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["private key", /-----BEGIN ([A-Z]+ )?PRIVATE KEY-----/],
  ["GitHub token", /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b|\bgithub_pat_[A-Za-z0-9_]{40,}\b/],
  ["Stripe live secret key", /\b(sk|rk)_live_[A-Za-z0-9]{20,}\b/],
  ["Slack token", /\bxox[abposr]-[A-Za-z0-9-]{10,}\b/],
  ["Anthropic API key", /\bsk-ant-[A-Za-z0-9_-]{20,}\b/],
  ["OpenAI API key", /\bsk-(proj-|svcacct-|admin-)?[A-Za-z0-9_-]{40,}\b/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["Supabase secret key", /\bsb_secret_[A-Za-z0-9_-]{20,}\b/],
  ["database URL with a password", /\b(postgres(ql)?|mysql|mongodb(\+srv)?|redis|rediss):\/\/[^:\s\/'"]+:(?!\s*(password|pass|pwd|secret|changeme|postgres|example|xxx+|\*+|\$\{|<|\[))[^@\s'"]{6,}@(?!(localhost|127\.0\.0\.1|db|postgres|mysql|redis|host)[:\/])/i],
];
function looksLikeServiceRoleJwt(text) {
  const m = text.match(/\beyJ[A-Za-z0-9_-]{10,}\.(eyJ[A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{10,}/g);
  if (!m) return false;
  for (const jwt of m) {
    try {
      const payload = Buffer.from(jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
      if (/"role"\s*:\s*"service_role"/.test(payload)) return true;
    } catch (_) { /* ignore */ }
  }
  return false;
}
function findSecret(text) {
  if (!text || typeof text !== "string") return null;
  for (const [name, re] of SECRET_PATTERNS) if (re.test(text)) return name;
  if (looksLikeServiceRoleJwt(text)) return "Supabase service_role key";
  return null;
}
const isEnvFile = (p) => /^\.env(\..+)?$/i.test(path.basename(String(p || "").replace(/\\/g, "/"))) && !SAFE_ENV.test(path.basename(String(p || "")));

// --- main --------------------------------------------------------------------
let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  let input;
  try { input = JSON.parse(raw); } catch (_) { process.exit(0); }
  try {
    const tool = input.tool_name || "";
    const ti = input.tool_input || {};

    if (tool === "Read" || tool === "NotebookEdit") {
      if (isSecretFile(ti.file_path || ti.notebook_path)) block(FILE_MSG);
    }
    if (tool === "Grep") {
      if (isSecretFile(ti.path)) block(FILE_MSG);
    }
    if (tool === "Bash") {
      const cmd = String(ti.command || "");
      for (const [re, msg] of DANGER) if (re.test(cmd)) block(msg);
      const readsSecretFile = new RegExp("(^|[\\s;&|(`$])(" + READERS + ")\\b").test(cmd) &&
        (ENV_TOKEN.test(cmd) || readsKeyFile(cmd, input.cwd));
      if (readsSecretFile) block(FILE_MSG);
    }
    if (tool === "Write" || tool === "Edit" || tool === "MultiEdit") {
      const file = ti.file_path || "";
      if (!isEnvFile(file)) {
        let text = ti.content || ti.new_string || "";
        if (Array.isArray(ti.edits)) text += "\n" + ti.edits.map((e) => e.new_string || "").join("\n");
        const hit = findSecret(text);
        if (hit) block("This text looks like a real " + hit + ". Keys never go in code or docs: " +
          "read it from an environment variable (process.env.NAME) and ask the user to put the value in .env.local " +
          "and the host's settings. If it is a fake value for a test, make it obviously fake (like sk_test_FAKE). " +
          "If it is real and was already pushed anywhere, use fix-a-leaked-key.");
      }
    }
  } catch (_) { process.exit(0); }
  process.exit(0);
});
