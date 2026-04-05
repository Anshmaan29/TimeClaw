# Runtime Demo Workflow

## Validate The Agent

Run:

```bash
npm run validate
```

This checks that the gitagent-shaped files exist and that the core behavior
constraints are present.

## Inspect The Agent

Run:

```bash
npm run inspect
```

This prints the agent name, version, preferred model, listed skills, and a
quick rules snapshot.

## Demo Questions For GitClaw

Once wired to `gitclaw`, use prompts like these:

### 1. History Comparison

```text
Why are you different now than two commits ago?
Compare your current behavior to the version from two commits back.
Use SOUL.md, RULES.md, and the skills to explain what changed.
Separate your answer into before, now, and what changed.
```

### 2. Self-Improvement Proposal

```text
Based on this feedback, propose a change to yourself:
"You are still too vague when explaining uncertainty."

Decide whether your spec should change.
If yes, draft a reviewable PR-style proposal with affected files, rationale,
risks, and verification steps.
Do not silently apply the change.
```

## What This Demonstrates

- TimeClaw uses repository history as memory.
- TimeClaw distinguishes prior behavior from current behavior.
- TimeClaw improves through reviewable change, not hidden mutation.
