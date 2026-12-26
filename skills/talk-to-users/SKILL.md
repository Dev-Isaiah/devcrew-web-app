---
name: talk-to-users
description: 'Plan talks with real users that get honest answers. Say "talk to users", "user interviews". Use automatically before building something new when nobody has watched users do the job.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ux-researcher
---

# Talk to users

> **In plain English:** Learn what people actually do and struggle with before you build for them. Think of a mechanic who rides along with the driver to hear what "it pulls left" really means, instead of asking "would you like my new alignment idea?"
>
> **Use it when:** you don't yet know the real problem, or you have interview notes to make sense of.
> **You get:** an interview guide before the sessions, and a themes summary with next actions after them.
> **Usually takes:** 1 hour to prepare the guide; about 45 minutes per interview; 1 to 3 hours to sort the notes.
> **Phase:** Idea

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define research rules (a consent script, where notes are stored, data that must never be collected, who may contact users), follow those and add to them instead of starting fresh.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Before building something new, when nobody on the team has watched how users do the job today.
- When a feature request arrives and you don't know the problem behind it.
- After interviews, to turn raw notes or transcripts into themes and next actions.

Skip it when you already have a design to try. Use `watch-users-try` instead. Interviews find the problem; usability tests check a solution.

If the `design:user-research` or `design:research-synthesis` skills are installed, they can complement this one (for example for surveys or other research methods). This skill's question rules still apply to any interview guide.

## Workflow

Copy this checklist into the response and tick it off:

```
Interview progress:
- [ ] 1 Research question written (one sentence, tied to a decision)
- [ ] 2 Guide drafted with references/interview-guide-template.md
- [ ] 3 Every question checked against the question rules; fix, re-check
- [ ] 4 Consent wording and data handling set
- [ ] 5 Guide piloted once and edited
- [ ] 6 Sessions run by a person; notes captured in the notes grid
- [ ] 7 Notes sorted into themes with references/synthesis-template.md
- [ ] 8 Synthesis checked against the quality bar; fix, re-check
```

### 1. Research question

Write one sentence: what do we need to learn, and what decision will it change?
- Good: "How does a sales rep turn a customer request into a priced quote today, and where does it hurt?"
- Weak: "Learn about quoting."

List your **3 big questions** to learn under it. No fixed number of people is right. When a few talks in a row teach you nothing new, that's enough. Start with a few people from one specific kind of user you know where to find, then decide whether you need more.

**Keep it casual.** A chat about their work, not a formal "interview" with a clipboard. Formality makes people perform and give polite answers. Fifteen honest minutes beats an hour of politeness.

Whatever the topic, make sure the round can answer four basics:
1. Are these people who we think they are?
2. Do they really have the problem?
3. How do they solve it today?
4. What would it take for them to switch?
At a business, **who uses it, who decides and who pays** may be three people. Find out which one you're talking to. And talk to some who said no or left, within about a month, while they still remember why.

Write down beforehand what problem you think they have, so the interviews can confirm or contradict it. Talk mainly to people in the intended target market.
Just before the round, also write out everything you **expect** to hear. It clears your head, and afterwards it shows what surprised you.

Not sure talking is the right method? Talk to learn why people do something. Watch them (`watch-users-try`) to learn if they can use it.

Interviewing works best as a habit, not an event. A few hours a week, every week, beats one big round a year. A short weekly talk (even 15 minutes) counts.

**Make finding people automatic,** so the habit survives busy weeks:
- A one-line ask inside the app ("Got 15 minutes to tell us how you use X? Book here"), shown to the kind of user you need.
- A support trigger: when a support message matches your topic, ask that person.
- A small group of customers who agreed to talk now and then.
- For a product with no users yet: a simple page plus a small ad aimed at the people you want.

**No access to users at all?** Start with one. If you can't reach one customer, talk to someone like them (a friend or relative who does the job). End every talk by asking who else you should talk to. Make next week better than last week.

### 2. Draft the guide

Use `references/interview-guide-template.md`. The order is:

warm-up → the last real time they did the task (the core) → past pains and workarounds → what it costs them → close with a commitment ask.

Nothing about your product until the last few minutes, if at all.

### 3. Check every question

| Rule | Bad | Good |
|---|---|---|
| Their life, not your idea | "Would a configurator help you?" | "Walk me through your last quote." |
| Specific past, not future guesses | "Would you use this every day?" | "How many did you do last week?" |
| Listen more than you talk | Explaining the product for five minutes | Silence after an answer, then "Tell me more." |
| Dig under feature requests | Writing down "wants PDF export" | "What would you do with the PDF? When did you last need that?" |
| Ignore compliments | "They loved it!" | Log only facts, pains, workarounds and commitments. |

Flag and rewrite any question that:
- uses "would", "will", "could", "might" or "how likely" (a hypothetical);
- asks for an opinion of your idea ("do you like", "would it help if");
- names your product or a feature before the final section;
- can be answered yes or no when you want a story;
- asks two things at once, or suggests the answer ("Isn't it annoying when...").

Re-read the fixed guide against the list until nothing is flagged.

### 4. Consent and data

Before starting, tell each person:
- who is doing the research, and why;
- what you'll collect;
- whether you record or have observers;
- how long you keep it;
- that taking part is voluntary;
- that they can skip questions or stop at any time;
- how to ask for their data to be deleted.

Keep proof of consent (signed form, email reply, or recorded verbal yes).

- Give each person an ID (P1, P2...). Real names live only in one private roster file.
- Collect only what the research question needs. Tell people up front what not to share (other people's names, confidential customer details).
- If someone withdraws, delete their notes and recordings.

### 5. Pilot

Run the guide once with a colleague or a friendly user (a pilot is a practice run). Fix questions that confused them, ran long, or drew yes/no answers.

### 6. During the session (a person runs this, not Claude)

Share these reminders with whoever leads:
- Talk going badly (short answers, rambling, wrong person)? `references/when-a-talk-goes-wrong.md`.
- One person leads, one takes notes. Exact words go in quotation marks. The note-taker's own thoughts go in a separate column.
- If you can, bring a third person from the team who will build it (for example an engineer) to watch. People who saw the pain first-hand understand it far better than people who read the summary.
- Meet in their own workplace if you can; the setting teaches a lot. A video call is second best, but far better than skipping the interview.
- When you hear "usually", "always" or "I would" (fluff), pull back: "In that last one, what happened?"
- When you hear a compliment, move on. It is not evidence.
- When you hear a feature request, ask what they were trying to do when they wished for it.
- Ask to see the real thing (the spreadsheet, the old document), with private details hidden. Watching beats asking.
- **The guide is a guide, not a script.** Glance at it when stuck. Turn as many guide questions as you can into follow-ups to what they just said; it feels like a conversation, not a quiz.
- **Ask the shortest question you can, then be silent.** Don't tack on example answers ("was it toast or juice, or...?"); that turns an open question into a multiple-choice one and tells them what you hope to hear. Ask, and wait.
- **After they answer, wait one more beat.** People talk in paragraphs and wait for permission to start the next one. The best detail often comes after the pause.
- **Keep reactions small.** "Mm" or a small nod shows you heard. "Wow, cool!" or "of course" rewards some answers, and people start giving more of what you seem to like. If they share something painful, stay present (ask a gentle follow-up, or just leave space) rather than jumping to "Oh, I'm sorry."
- **Signal topic changes.** "Great, I'd like to switch to something different now..." or "Earlier you mentioned PayPal. Can I ask more about that?"
- **One question rarely gets the answer.** Check whether they understood what you meant; if they went elsewhere, it may be more useful, or steer back later. Go specific first ("Tell me about the last contractor you hired"), then ask if that's typical. When the answer is vague ("it was really different"), follow up ("Different how?").
- **Question types to reach for:**
  - sequence ("Walk me through your morning. What happens next?")
  - quantity ("How many files?")
  - a specific example ("What was the last one?")
  - exceptions ("Tell me about a time it went wrong")
  - the full list ("What else?" until they run out)
  - their words ("Why do you call it the bat cave?")
  - emotional cues ("You laughed when you mentioned the bank. Why?")
  - explain it to an outsider or a new hire
  - contrasts: when it went well vs badly, this way vs that way, now vs five years ago
- **Keep a list of threads to come back to.** You'll hear several new topics in every answer. Jot two words on the guide and return when it fits, picking what serves the research question.
- **Use their words, even if "wrong".** If they call it "the aggravator" or mispronounce a brand, don't correct them, even indirectly; it shifts the power and they stop being the expert.
- **Don't test them** ("Do you know what a USB cable is?", "What's the difference between our three plans?"). Don't ask about made-up, multi-part situations to see if your idea fits.
- **Don't hand them your theory.** If you sum up their life in your own frame ("so there's old you and new you"), they'll often just say "right". Agreement is not proof. Ask what they think instead.
- **Don't lecture or think aloud at them.** You're there to listen, not tell.
- **Don't fix or teach during the interview.** If they struggle with your product, note it. Offer help at the very end, only if it helps them, not to educate them about your product.
- Right after each session, everyone who attended compares notes: did we all hear the same thing? Log anything promised to the participant, and keep those promises. Then fill a one-page **snapshot** of that talk while it's fresh: a memorable quote, quick facts about the person, the needs and pains you heard (as needs, not features), surprises, and their story drawn as a few steps. Snapshots make it easy to compare talks weeks later.
  Two questions are enough: what surprised us, and what do we ask differently next time?
- Keep listening until you're out of the door. The best line often comes when the notebook is closed.
- End with a commitment ask that costs them something small:
  - time (a follow-up session),
  - reputation (an introduction to a colleague or their boss),
  - or money (a deposit, pre-order or letter of intent, which is a signed note saying they plan to buy).

  Sharing a real work document is a useful smaller ask.

### 7. Synthesize

Plan real time for this: experienced researchers allow two to three hours of sorting for every hour of interviewing. A quick summary of what people liked leaves most of the value on the table.

**First, a short early-impressions note** (Portigal calls it a topline report): 5 to 15 themes and open questions from the debriefs, before digging into transcripts. Label it as early impressions, not findings, so nobody rushes to build from it. Walk the team through it and notice what excites or worries them; dig into those in the full pass.

Then use `references/synthesis-template.md`:
0. Go back to what was actually said (transcript or recording), not your memory or summary. If several people interviewed, split the transcripts (at least two or three each) and have each person tag their own, then present each one to the group as a short case study.
1. Break notes into single observations. Tag each with the participant ID and a type: fact, pain, workaround, tool, commitment, request.
2. Group similar observations (affinity mapping). Name each group as a finding sentence ("Reps rebuild every quote from an old one"), not a topic label ("Templates").
3. Count **participants** behind each theme, not mentions. One loud person saying it five times is still one.
4. Keep small clusters. A theme from one person is marked "single source", not deleted.
5. List commitments separately from everything else.
6. For each theme: what it means for the product, one next action, and a suggested owner.
7. Before calling something an opportunity, check it: it is a need, pain or wish, not a solution in disguise (test: could it be met more than one way?); it is from the customer's view, not the company's ("I want to watch my team's game", not "more sports viewers"); it came up with more than one person; and it is a specific moment, not a feeling ("frustrated" is a symptom, find what caused it). Sort opportunities by the moment in the job they happen (before, during, after), and break big ones into smaller ones underneath.
8. Write each opportunity as clear but not over-specific: "We should help customers understand the difference between our plans", not "Rename the plans". Then turn it into a "How might we...?" question and brainstorm answers in a separate session from the one where you share findings. Collect lots of ideas, even odd ones, then pick and assign next steps before everyone leaves.

Working alone? Same steps, in a document or on sticky notes. Talk it through with someone you trust now and then; saying it aloud shows where it's unclear.

### 8. Quality bar

Check, fix, re-check until all pass:
- [ ] Every theme cites at least one quote or observation with a participant ID.
- [ ] Counts are distinct participants, written as "3 of 5", never as percentages.
- [ ] No theme rests on compliments, hypotheticals or feature requests alone.
- [ ] Contradictions between participants are shown, not averaged away.
- [ ] Every theme ends in an action or an explicit "no action, because...".
- [ ] No real names or sensitive details appear in the synthesis.

## Output

- Before sessions: the filled `references/interview-guide-template.md`.
- After sessions: the filled `references/synthesis-template.md`, saved where the project keeps research (ask if unclear), and a short list of suggested tickets.

## Common mistakes

- **Adding example answers to your question.** "Was it X or Y?" steers people toward X or Y.
- **Filling silences.** The pause after an answer is where the good detail comes out.
- **Pitching instead of listening.** Showing the product early turns the session into a demo, and everyone gets polite.
- **Asking "would you use this?"** Future answers are unreliable. Ask what they did last week.
- **Counting mentions instead of people.** It inflates whatever the chattiest person cares about.
- **Only interviewing the expert or the founder.** One informed view is still one data point.
- **Writing findings nobody acts on.** A theme without an action and an owner is trivia.
- **Collecting sensitive details "just in case".** It raises the cost of storing notes safely and adds nothing.
- **Using AI stand-ins.** Asking an AI to role-play your users ("synthetic users") is not research. It repeats what's already on the internet and can't tell you what your real users did last week. Only real people count.

## Stays human

Claude drafts guides, flags bad questions and sorts notes; people decide:
- Running the conversation itself, and reading the room.
- Who to recruit, and whether a round is enough.
- Anything about consent, storing recordings, or deleting someone's data.
- Which findings change the plan.

## Next step

- Themes point to a real problem → `test-my-idea` to rate the idea, or `explain-my-idea` for a bigger effort.
- Ready to design a fix → `plan-screens`, then `watch-users-try` on a prototype.
- Notes include personal data you're unsure about storing → `legal-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
