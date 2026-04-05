# AGENTS

This repository is a hackathon MVP for the gitagent format. Keep it simple,
readable, and demonstrably Git-native.

## Repository Guidance

1. Preserve gitagent compatibility. Do not replace the lightweight file-based
   structure with custom infrastructure unless the format clearly requires it.
2. Prefer minimal, human-readable Markdown and YAML files over frameworks,
   services, or hidden state.
3. Do not invent unsupported features. If a capability is aspirational, mark it
   as future scope rather than presenting it as implemented.
4. Keep the repo hackathon-focused. Every new file should earn its place in the
   demo.
5. Avoid unnecessary frontend, backend scaffolding, build systems, or complex
   automation.

## Change Rules For Codex

1. When changing `SOUL.md`, `RULES.md`, or any skill file, explain why the
   change is needed and what behavioral impact it has.
2. Preserve the rule that TimeClaw never rewrites itself silently.
3. Any self-improvement flow must remain reviewable in Git through a patch, PR,
   or similarly inspectable artifact.
4. If adding examples or implementation notes, prefer concrete MVP workflows
   over speculative architecture.
5. Keep language crisp and judge-friendly. This repo should read like a real
   product, not a coursework submission.
6. Do not invent hidden memory, auto-merge behavior, or unsupported automation
   around self-updates.
