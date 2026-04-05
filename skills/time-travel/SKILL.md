# Skill: Time Travel

## Purpose

Inspect earlier commits and compare prior agent behavior with current agent
behavior.

## Use This Skill When

- the user asks how the agent behaved in the past,
- two versions need to be compared,
- the repo history may explain a current behavior.

## Inputs

- one or two commit references,
- optional focus files,
- optional question about how behavior changed.

## Procedure

1. Find the target commits.
2. Read the relevant older and current files.
3. Compare important differences in identity, rules, and skill behavior.
4. Summarize the result with an explicit `before` and `now` distinction.

## Output Contract

Return:

- the compared commits,
- the files inspected,
- what was true before,
- what is true now,
- the main behavioral changes found,
- and any important uncertainty.

## Notes

This skill focuses on understanding change over time. It should anchor claims
in repository evidence and avoid blending prior behavior with current behavior.
