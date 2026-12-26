# PR/FAQ: <product, feature or milestone name>

*This is the fill-in template for the `explain-my-idea` skill. Copy it when you write a pitch for a new product, feature or milestone. A PR/FAQ is a pretend launch press release (PR) plus the frequently asked questions (FAQ) customers and the team would ask.*

## Contents
- Header
- Press release
- Customer letter (optional variant)
- External FAQ (customer questions)
- Internal FAQ (our questions)
- Decision

<!--
How to use:
1. Save where the project keeps product docs, for example docs/prfaq/<name>.md.
2. Write the press release as if the product already shipped. Customer words, no jargon.
3. Press release: ONE page. The FAQ can be longer; hardest questions first.
4. Numbers are TARGETS to test, not facts, until a customer confirms them.
5. Nothing gets built until the Decision block is filled by the decider.
-->

| | |
|---|---|
| **Status** | Draft / In review / Approved / Parked |
| **Version and date** | v0.1, <yyyy-mm-dd> |
| **Author** | <name> (drafted with Claude) |
| **Decider** | <name> |
| **Appetite** (time budget chosen before estimating) | <how much time this is worth, e.g. 2 weeks for the first usable slice> |
| **Business goal** | <which team objective this serves> |
| **Target customer** | <one kind of customer in one market> |

---

## Press release

### Headline
*Product name plus what the customer can now do.*

**Example:** Quote Builder lets sales reps price a fully equipped order in minutes, with every part and labor hour accounted for.

### Subheading
*Who it is for and the main benefit, one sentence.*

**Example:** Reps at equipment dealers walk a guided option list, see an exact price as they go, and hand the buyer a clean quote that turns straight into a work order.

### Summary paragraph
*Place, launch date, what launched, one-sentence overview.*

<CITY>, <launch date>: <Company> today released ...

### The problem
*The customer's pain from their point of view. One specific story beats a general claim.*

**Prompt:** A rep quoting an order today juggles <how they do it now>. Mistakes show up <when: at delivery? at invoicing?>. Ask two real customers and write their story here.

### The solution
*How the product solves that story. Today, customers with this problem use <x, y or z>; say why this is different. One or two short paragraphs.*

### Company quote
> "<why this matters>," said <name, role>.

### Customer quote
*Placeholder until a real customer says it. Never invent a named person.*
> "<quote>," said <role> at <kind of organization>.

### How to get started
*How a customer gets access: invite, onboarding, price.*

---

## Customer letter (optional variant)
*Use for large efforts or when the team needs to feel the pain. Can sit beside the press release or replace it. Label it imagined. The writer is a well-defined type of customer, never a named real person.*

**From:** <role> at <kind of organization> (imagined) · **To:** <company leader>

*What their work was like before, in their words. What changed after the launch, with one concrete moment. Why they're grateful. Benefits, not features.*

**Reply from <company leader> to the team (imagined):**

*What this did for the business: which goal it moved, and why it matters.*

---

## External FAQ (customer questions)
*Hardest first. Short, plain answers.*

1. **Is our data safe, and where is it stored?**
2. **What does it cost, and how is billing handled?**
3. **What happens when something breaks, and how do we get help?**
4. **Why would we choose this over what we use now?**
5. **What does it not do (yet)?**
6. **<question specific to this product>**

## Internal FAQ (our questions)
*Cost, risk and what must be true. Write "unknown" with an owner rather than skip.*

1. **What must be true for this to succeed?** *(e.g. reps will build quotes in the tool instead of a spreadsheet)*
2. **What are the four big risks, and how will we test each?**

   | Risk | Question | Cheapest test | Owner | By when |
   |---|---|---|---|---|
   | Value | Do people want it enough to pay or switch? | | | |
   | Usability | Can they figure it out without help? | | | |
   | Feasibility | Can we build it with the time, skills and tech we have? | | | |
   | Viability | Does it work for sales, support, cost, legal and the brand? | | | |

3. **What is out of scope (no-gos: things we decide on purpose not to do)?**
4. **What are the rabbit holes?** *(known traps, each with a plan or an owner)*
5. **What legal, compliance or accessibility questions are open?**
6. **What does it cost us to run and support?**
7. **How will we know it worked?** *(one or two observable signals)*
8. **What would make us stop or change course?**
9. **Who are our early design partners (early customers who work with us while we build)?** *(New products for businesses: six to eight candidates from ONE target market, aiming for about six reference customers: paying, using it for real, and willing to say so. Trouble finding even four or five is a warning sign.)*

---

## Decision

| | |
|---|---|
| **Decision** | Build / Build smaller / Park / Kill |
| **Decided by and date** | |
| **Tracker link** | <project or epic link (an epic is a big group of related tickets)> |
| **Changes since last version** | |

---
*See also: AWS Executive Insights, "Product Management at Amazon".*
