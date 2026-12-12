---
ddx:
  id: US-071
  type: user-stories
  status: deprecated
  links:
    - kind: informed_by
      to: FEAT-010
    - kind: informed_by
      to: ADR-027
---

# US-071: An agent in the new app finds HELIX

> **Retired 2026-12-12.** `@ux-builder/create-app`, the starter this story
> describes, was removed. Studio is now the way to start an app: a person
> describes it in a conversation and gets a draft app. HELIX's own install and
> its `frame` mode set up a repository's documents. Nothing replaces a starter
> for a React app in code. This document is kept as a record; the last source
> is at commit `d73ba8e`.

**Feature**: FEAT-010 — A new app starts on HELIX
**Feature Requirements**: HLW-03
**PRD Requirements**: FR-45
**Priority**: P1
**Status**: Retired 2026-12-12 (was: draft)

## Story

**As a** coding agent working in the new app
**I want** to be told HELIX is installed and where its documents are
**So that** I frame and evolve requirements in HELIX before I build

## Context

Guidance files the starter writes (FEAT-004 SDK-09).

## Walkthrough

1. The agent reads CLAUDE.md, invokes the `helix` skill and finds the marker.

## Acceptance Criteria

- [ ] **US-071-AC1** — Given a created app, when `AGENTS.md` and `CLAUDE.md` are read, then they say the `helix` skill is installed in `.claude/skills/helix/`, name the marker and `docs/helix/`, and give the order of work: HELIX first (frame or evolve), then the blueprint, the patterns, lint, the audit and the assessment; and they point other agent hosts to HELIX's install guide.

## Test Scenarios

| Scenario | AC ID | Input / State | Action | Expected Result |
|----------|-------|---------------|--------|-----------------|
| Guidance | US-071-AC1 | Created app | read | HELIX named; order of work |

## Dependencies

- **Feature Spec**: FEAT-010
- **Feature Requirements**: HLW-03
- **PRD Requirements**: FR-45

## Out of Scope

- See FEAT-010 "Out of Scope".
