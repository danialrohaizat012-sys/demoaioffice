---
name: add-approval-rule
description: Change when a staff must ask the boss before acting (stricter or more relaxed). Use when the boss says something like "ask me before X" or "you can do Y without asking".
---

# Add or change an approval rule

1. Confirm the staff, the action, and the limit (for example: prices above RM500, sending to new customers).
2. Edit the `## Tools` or `## Rules` section of `staff/<id>/CLAUDE.md` with one clear line.
   Relaxing a rule is only for one specific tool and action, never "do anything".
3. Asking means writing `approvals/<id>.md` (format in OFFICE.md) and waiting for the answer.
4. Read the new rule back to the boss in one sentence.
