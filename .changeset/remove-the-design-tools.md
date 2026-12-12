---
"@ux-builder/ui": minor
"@ux-builder/audit": patch
---

`@ux-builder/create-app`, `@ux-builder/mcp`, `@ux-builder/design` and `@ux-builder/trace` are removed, and the UI no longer calls them. `checkCard` writes no trace and ignores its `trace` option; `traceWritten` is deprecated and resolves at once. `ux-builder-blueprint alternative choose` and `compare` no longer read or write a design state, `wireframes` no longer waits for a recorded modality, and `check --diff` no longer reads recorded decisions, so it warns about every addition. The agent guidance (`AGENTS.md`, the `ux-builder-ui` skill) no longer mentions the MCP server, the starter or the episode trace.
