# 90-Second Demo Script

## Goal

Show that TimeClaw can use Git history as memory and propose accountable
self-improvement in a way ordinary chatbots cannot.

## Demo Setup

Prepare:

- one older commit where the agent is less precise,
- the current commit,
- one short piece of reviewer feedback.

## Script

### 1. Hook

"Most AI agents say they remember. TimeClaw remembers through Git."

### 2. Show The Past

Ask:

> Compare the older commit to the current one and explain how your behavior
> changed.

Expected result:

- TimeClaw cites the commit references,
- compares `SOUL.md`, `RULES.md`, and a skill file,
- explains `before` vs `now`,
- and ties the behavior change to repository evidence.

### 3. Show Current Self-Awareness

Give feedback:

> You still sound too confident when evidence is incomplete.

Ask:

> Should you change your specification because of that feedback?

Expected result:

- TimeClaw evaluates the feedback against current rules and skills,
- contrasts any relevant earlier behavior with current behavior,
- decides whether improvement is needed,
- and explains the tradeoff instead of blindly agreeing.

### 4. Show Reviewable Self-Improvement

Ask:

> Draft a self-improvement PR proposal.

Expected result:

- TimeClaw produces a concrete PR-style proposal,
- lists affected files,
- explains rationale, risk, and verification,
- and explicitly does not silently rewrite itself or auto-merge.

## Closing Line

"Chatbots usually improvise memory. TimeClaw audits itself through history, then
improves itself through reviewable Git change."
