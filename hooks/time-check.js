#!/usr/bin/env node
// Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
// DevCrew time check. Reminds Claude to check in when one request runs long, because
// the person can't tell careful work from endless work.
// It only adds a short note for Claude. It never blocks a tool and never stops work.
// It saves two times (when the request started, when it last reminded) in the
// computer's temp folder, one small file per session. It sends nothing anywhere.
// Change the 10 minutes with the environment variable DEVCREW_CHECK_IN_MINUTES (0 = off).
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const setting = Number(process.env.DEVCREW_CHECK_IN_MINUTES);
const FIRST = process.env.DEVCREW_CHECK_IN_MINUTES && Number.isFinite(setting) ? setting : 10;
const AGAIN = FIRST * 2;

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  try {
    const input = JSON.parse(raw);
    const id = String(input.session_id || "").replace(/[^A-Za-z0-9-]/g, "").slice(0, 80);
    // Helpers (subagents) have their own agent_id. Only the main chat can check in with the person.
    if (FIRST <= 0 || !id || input.agent_id) return;

    const dir = path.join(os.tmpdir(), "devcrew-web-app-time");
    const file = path.join(dir, id + ".json");
    const now = Date.now();
    const save = (data) => {
      fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
      fs.writeFileSync(file, JSON.stringify(data));
    };

    // A new message, or an answer to a question, starts the clock again.
    if (input.hook_event_name === "UserPromptSubmit" || input.tool_name === "AskUserQuestion") {
      save({ start: now, reminded: 0 });
      return;
    }

    let seen;
    try { seen = JSON.parse(fs.readFileSync(file, "utf8")); } catch (_) { save({ start: now, reminded: 0 }); return; }
    const due = seen.reminded ? seen.reminded + AGAIN * 60000 : seen.start + FIRST * 60000;
    if (now < due) return;
    save({ start: seen.start, reminded: now });

    const minutes = Math.round((now - seen.start) / 60000);
    const note = "DevCrew time check: about " + minutes + " minutes since the person's last message (this can include time spent waiting for them). " +
      "If this is a small fix or check, stop at the next safe point: say what's done and what's left, and offer \"Finish up\" (recommended) or \"Keep checking\". " +
      "If it's a bigger job they agreed to, give a one-line update and carry on. " +
      "Don't skip the project's tests or a recheck of a serious security fix. " +
      "Before your final message, close every test server, listener and helper you started, and delete test rows you made.";
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: note },
    }));
  } catch (_) { /* never get in the way */ }
});
