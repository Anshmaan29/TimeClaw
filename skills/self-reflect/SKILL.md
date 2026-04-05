# Skill: Self Reflect

## Purpose

Analyze feedback and decide whether the agent should improve its instructions or
behavior.

## Use This Skill When

- the user gives critique,
- the agent appears to be underperforming,
- the agent needs to think about improving itself.

## Inputs

- feedback, critique, or bug report,
- current agent files,
- optional history if it is useful.

## Procedure

1. Restate the issue clearly.
2. Check whether the issue comes from the current instructions, skills, or a
   simple execution mistake.
3. If history is relevant, compare the current behavior with an earlier version
   before recommending change.
4. Decide whether improvement is needed.
5. Explain the reasoning and tradeoffs.

## Output Contract

Return:

- the feedback being considered,
- the files or sections that seem relevant,
- any relevant contrast between earlier and current behavior,
- a conclusion,
- and a short explanation of why.

## Notes

This skill may use history as supporting context, but its main job is to judge
whether change is needed, not to draft the final proposal.
