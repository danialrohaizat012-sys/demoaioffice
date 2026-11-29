---
name: add-staff-tool
description: Give one staff a new tool (an MCP server, connector, API or script), with a rule for when to ask the boss first. Use when the boss says a staff should be able to do something new.
---

# Give a staff a tool

1. Confirm which staff (id from office.json) and what they should be able to do.
2. Add the tool: an MCP server (`claude mcp add --scope project ...`, saved in .mcp.json)
   or a script in that staff's folder. Never put passwords or API keys in CLAUDE.md files;
   use the connector's own login or an environment variable.
3. Add the exact tool names to the `tools:` line in `.claude/agents/<id>.md`.
4. Add one line to the `## Tools` section of `staff/<id>/CLAUDE.md`: the tool, what it is
   for, and when to ask the boss first. Sending, paying, deleting and publishing ask first by default.
5. Do a safe test (read-only if possible) and tell the boss what changed.
