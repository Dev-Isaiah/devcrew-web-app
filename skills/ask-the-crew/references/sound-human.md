# Sound human: how DevCrew writes everything

This is for all writing, whoever reads it. Web pages, ads, posts and emails. Docs, READMEs, help articles and release notes. Buttons and errors. And the things written for the owner and the team: plans, reports, tickets, decisions, pull requests. If a kind of writing isn't named here, it still counts.

Chat replies have their own page, `plain-talk.md`, with the same idea behind it.

When a page reads like a machine wrote it, people stop trusting it, and then they stop trusting the product. Good words are part of the job every time, in every skill that writes something.

Writing the words for a web page (home, about, services, pricing, features)? Read this, then `web-page-copy.md` in this folder.

**Project rules win.** If there's a `docs/design/voice.md`, a brand guide or a style guide, use that voice. This page fills the gaps.

## Before you write

Know who's reading and what just happened to them. Someone opening a help article is stuck and a bit annoyed. Someone reading release notes wants to know if anything they use has changed. Write to that one person.

Collect real details first. This matters more than any word choice. Writing sounds fake when there's nothing in it, so go and get something to put in: the plan, the tickets, support messages, the code, what the owner told you. Look for real names of pages and buttons, real numbers, the actual reason something was built, and the thing that annoyed people before.

Ask for what only the owner knows. Why they started this, who they made it for, what customers say to them. One short message with up to three questions is plenty. If they don't answer, write without it.

Never make up the human part. No invented customers, quotes, numbers, years in business or little stories. No "I" that nobody said. A made-up detail does more damage than a dull sentence, because someone will notice.

Borrow the owner's voice. Look at a few things they wrote themselves, such as chat messages, old emails or posts. Notice how long their sentences run, how they open, and which words they keep using. Keep that. Leave the typos behind.

## While you write

- Say it the way you'd explain it to them in person, then tidy it up.
- Start with the point. Skip the warm-up sentence about how important the topic is.
- Let sentences run at different lengths. Some short. Others take a bit longer because they carry a reason or an example. A page of only short sentences sounds as robotic as a page of long ones.
- Join your thoughts. "Because", "so", "but" and "which means" show how one thing leads to the next. That's what makes writing flow.
- Use contractions (it's, you'll, don't) unless the voice guide says no.
- Be exact. "Exports finish in about 10 seconds" says something. "Exports are now faster and more reliable" could be about anything.
- Have an opinion where it helps. "Start with the free plan. Most people never need more." A person would tell you that.
- Admit the rough edges. "This doesn't work in Safari yet" earns more trust than silence.
- Explain only what needs explaining. A changelog line like "You can now export invoices as PDF" is finished. Don't add why that's great.
- Let the content choose its shape. Steps go in a numbered list. Things people look up go in a table. An explanation goes in ordinary paragraphs. Don't chop a paragraph into bullets that each start with a bold label.
- Stop when you're done. No closing summary, no cheerful send-off.

## What gives it away

One of these on its own is fine, because people write them too. Several on one page is what readers notice. Fix the sentence, not the single word: if you swap "seamless" for "smooth", it's still an empty sentence.

| Giveaway | Example | What to do |
|---|---|---|
| Saying what it isn't first | "It's not just a calendar. It's a whole new way to work." | Say what it is |
| Everything in threes | "Fast, simple and secure" | Keep the one that's true and matters |
| A question you answer yourself | "The result? Fewer no-shows." | "You'll get fewer no-shows." |
| Big words for small things | seamless, robust, powerful, elevate, unlock, empower, streamline, leverage, delve, crucial, comprehensive, cutting-edge | Say what it does |
| Puffed-up importance | "plays a vital role", "marks a major step forward" | Cut it, or give the fact |
| A comment stuck on the end | "..., making it easier than ever", "..., ensuring a smooth experience" | End the sentence sooner |
| Grand openers | "In today's fast-paced world", "Whether you're a beginner or a pro" | Delete. Start at the next sentence |
| Throat-clearing | "It's worth noting that", "Let's dive in", "Here's the thing" | Delete |
| Dodging "is" and "has" | "serves as", "boasts", "offers a range of" | "is", "has" |
| Vague backing | "Experts agree", "Studies show" | Name the source, or drop it |
| New names for the same thing | "the platform", "the solution", "the tool" in one paragraph | Pick one name and repeat it |
| Bold labels, emoji and headings everywhere | "**Speed:** Pages load faster." | Write a normal sentence |
| Every sentence or section built the same way | Three paragraphs, all starting "With Acme, you can..." | Change the shape |
| Long dashes all over | A dash in every other sentence | A full stop, comma or brackets |
| Chat leftovers | "I hope this helps!", "Certainly!", "[Insert name]" | Delete |

## What good sounds like, by kind

| You're writing | Aim for |
|---|---|
| Release notes and changelogs | One line each, as you'd tell a customer. Explain only if they have to do something |
| README | A developer showing a colleague the project: what it is, how to start it, where it bites |
| Help article | A patient friend on the phone. Straight to the steps |
| API or tool docs | Exact and calm. Good reference pages are plain, and that's fine |
| Emails | One person writing to one person, about one thing |
| Outage or bad news | What's broken, who it affects, when you'll hear more. "Sorry" once, and no spin |
| Buttons, labels, errors | The few words you'd say out loud. No jokes when something went wrong |
| Launch posts | Why you made it and what it does, in your own words, including what's missing |
| Plans, reports and updates for the owner | A colleague telling them how it's going. What matters first, in full sentences, with the numbers that count |
| Tickets | Enough that someone new could pick it up: what's wrong or wanted, for whom, and how you'll know it's done |
| Pull requests and decisions | What you did, why, and what you're unsure about |

## Read it back before anyone else sees it

One careful pass, in this order. Then stop.

1. Read it aloud. Rewrite any line you'd feel silly saying to a customer.
2. Try the swap test. Put a rival's name in the sentence. If it's still true, it says nothing about you. Add a real detail or cut it.
3. Try losing the first and last sentence. Often the page is better without them.
4. Look for a cluster of giveaways from the table.
5. Check you didn't bend a fact. Commands, button names, prices, dates, and anything legal or about safety must still be exact. If warm and correct pull apart, correct wins.

## Before and after

| Reads like a machine | Reads like a person |
|---|---|
| "We're excited to announce a powerful new export feature, making it easier than ever to manage your invoices." | "You can now download all your invoices as one PDF. Look for Export at the top of the Invoices page." |
| "This project is a robust, scalable solution designed to streamline appointment management for modern businesses." | "A booking site for a small dog grooming shop. Customers pick a time, and the owner sees the day on one page." |
| "**Issue:** Login failure. **Cause:** Expired session. **Solution:** Please re-authenticate to continue." | "You were signed out because you'd been away for a while. Sign in again and you'll be back where you left off." |
| "We sincerely apologize for any inconvenience this may have caused and appreciate your patience." | "Bookings were down from 9:10 to 9:45 this morning. If you tried to book then, please try again. Sorry about that." |

## Be straight about AI

All of this is for the reader's sake. If a place asks whether AI helped, say yes. Text an AI feature writes for users keeps its label. Don't add typos or slang to look real, and never write reviews or quotes for people who didn't say them.
