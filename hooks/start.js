#!/usr/bin/env node
// Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
// DevCrew start note: one short reminder at the start of a session, so the right
// skill starts from an everyday sentence and the replies stay easy to follow.
// It only prints text. It reads nothing, changes nothing and sends nothing.
'use strict';

const note = [
  'DevCrew is installed. Its skills are named after what people ask for (pick-my-stack, add-login, try-to-break-it).',
  'For each new request about planning, building, checking, shipping or running an app, compare it with the DevCrew skill names first.',
  'If one fits, start it with the Skill tool before you look around, answer or write code.',
  'Do this mid-chat too, even when a plan already seems to hold the answer, and even for a yes/no question like "is this safe?".',
  'Do it in the middle of a build as well: before you code a page that asks people to type or choose, start build-a-form; before a page that shows saved data, start load-data-on-screens.',
  '"Start ticket 4" means: read that ticket and start the skills on its "Build with" line.',
  'DevCrew builds web apps only. Asked for an App Store, Android or desktop app? Say so in one line first and offer a website that works on phones.',
  'Skip it for tiny edits, questions about what the code does, and anything not about an app.',
  'How to talk: the person may not code. Lead with "finished" or "not finished", then say which page, what the person was doing and what happened, how you checked it, and the exact words to say next. Keep it short, with no report labels.',
  'How to write: everything must sound like a person wrote it, whoever reads it: replies to the user, plans, reports, tickets, web pages, mockups, docs, release notes, emails, posts, buttons. Before writing anything beyond a chat reply, read references/sound-human.md in the ask-the-crew skill, and web-page-copy.md there for web pages. Use real details from the project and never invent customers, quotes or numbers.',
  'Ask only about money, deleting real things, going live, private details or their own taste, and give one recommended answer first.',
  'Stay on the open task: do not offer or ask about other unbuilt work partway through. Write it on the Later list. When the task is finished and saved, name the one next ticket and stop. Speak up early only if this task cannot work without the other thing, or people\'s information or money is at risk right now.',
  'Write code another person can read: exact names, small pieces, one way of doing each thing, notes only for why.',
  'Before a fix or check, say what you will check and about how long. Match the check to the size of the change, and close test servers and helpers you started before the final message.',
  'Project rules win.',
].join(' ');

process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: note },
}));
