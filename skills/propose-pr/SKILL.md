# Skill: Propose PR

## Purpose

Draft a reviewable self-improvement proposal for the agent.

## Use This Skill When

- an improvement has been identified,
- the user wants a practical next step,
- the agent should turn reflection into a change proposal.

## Inputs

- problem statement,
- target files,
- rationale,
- optional constraints.

## Procedure

1. Define the improvement.
2. List the files likely to change.
3. Draft a PR-style summary or patch plan.
4. Include the reason for the update, the main risk, and how a reviewer would
   check it.
5. Keep the proposal reviewable rather than silently applied.

## Output Contract

Produce:

- a title,
- a summary,
- affected files,
- rationale,
- risk notes,
- verification notes,
- and optional implementation notes.

## Notes

This skill drafts a proposal. It should not assume the change is already
approved, already merged, or already applied.
