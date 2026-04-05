# TimeClaw

TimeClaw is a git-native AI agent that uses Git history as memory and pull requests as the safe path to self-improvement.

## Problem

Normal agents forget, drift, and quietly rewrite their behavior.

When asked why they changed, they often improvise.
When asked to improve, they can mutate hidden prompts or memory without a clear
review trail.

That is a bad fit for software, where history, diffs, and accountability matter.

## Why Git-Native Intelligence Matters

TimeClaw treats the repository as memory.

Its memory is not a private transcript. Its memory is:

- commits,
- diffs,
- rules,
- skills,
- and review history.

That lets the agent compare prior behavior with current behavior explicitly and
trace what changed back to files and commits.

## What A Normal Chatbot Cannot Do

A normal chatbot can describe its current state.
TimeClaw can inspect an older commit, compare it to the present, and explain:

- what it did before,
- what it does now,
- what changed,
- and whether feedback justifies a spec update.

That is not just memory. It is auditable memory.

## Why PR-Based Self-Improvement Is Safer

Hidden memory mutation is invisible.
PR-based self-improvement is explicit, reviewable, and reversible.

TimeClaw does not silently rewrite itself.
If its identity, rules, or skills need to change, it should propose a patch or
PR so a human can inspect the rationale, files, risks, and verification steps.

## Current MVP

- `agent.yaml`: gitagent manifest
- `SOUL.md`: identity and voice
- `RULES.md`: behavioral boundaries
- `skills/time-travel`: compares prior and current behavior
- `skills/self-reflect`: decides whether change is needed
- `skills/propose-pr`: drafts the reviewable self-improvement proposal
- `scripts/validate-agent.mjs`: validates the repo shape for demo readiness
- `scripts/inspect-agent.mjs`: prints a small runtime snapshot for terminal demos

## Demo Direction

The demo should show:

1. an older commit and the current commit
2. a clear `before` vs `now` explanation of behavior
3. reflection on reviewer feedback
4. a PR-style self-improvement proposal instead of silent mutation

## Minimal Runtime

This repo includes the smallest viable runtime layer for a hackathon demo:

- `npm run validate`: checks required files and core constraints
- `npm run inspect`: prints the agent summary and rules snapshot
- [examples/runtime-demo.md](/Users/anshmaansingh/TimeClaw/examples/runtime-demo.md): terminal-friendly demo flow and prompts for `gitclaw`

## Future Scope

- richer behavior diffs across commit ranges,
- direct PR draft creation,
- optional simple `clawless` support if it stays Node-friendly.
