# ai-office-host-antigravity

## 5.6.1 - 2026-12-30

### Changed
- Version alignment only.

## 5.6.0 - 2026-12-30

### Added
- Office MCP server, hooks and worker agent. Not verified against a real Antigravity host.

### Added
- MCP server with the `oficina_*` tools, plus `oficina_join` and `oficina_call`.
- `PreToolUse`, `PostToolUse`, `PreInvocation` and `Stop` hooks over the core desk: identity, card scope, subagent tickets and limit, bus delivery and the team rule.
- `ai-office-worker` subagent; the reviewer can record its verdict.

### Changed
- `scripts/verify.mjs` and the empty `SessionStart` hook are replaced by `hooks/desk.mjs`.

### Fixed
- A denied permission in headless mode is reported as a failed run.
- `spawnSubagent` returns the final status instead of `starting`.

Tested with hand-written events and a fake `agy`. Not verified against a real Antigravity CLI, app or IDE.

## 5.5.0 - 2026-12-29

### Added
- Shared desk rules in `ai-office-core` (identity, role policy, scope guard, tickets, independent reviewer).
- Every briefing lists installed skills that match the card, or asks the agent to create the missing ones.
- `ai-office doctor` and pinned, reproducible OpenCode installs.

### Fixed
- Evidence must point to something real, and a gate with every phase not applicable no longer closes a code card.
- A new run no longer keeps the previous run's sessions, bus or seats.
- The office is never rooted in the home folder or a disk root.
- The Antigravity Stop hook no longer takes the office from the home folder.

## 5.4.0 - 2026-12-29

### Fixed
- Wrong `agy` headless arguments, and failed runs reported as successful.
- The `Stop` hook did not use the documented decision format, so it never blocked.
- The skill pointed to a `card.md` file that the engine never writes.

Tested with a fake `agy` executable and hand-written hook events only. Not verified against a real Antigravity CLI or IDE.

## 5.3.0 - 2026-12-28

### Changed
- Version aligned with the rest of the 5.3.0 release. No adapter-specific changes recorded.

Earlier 5.0.x releases are described in the [root changelog](https://github.com/SOCRAMbt/AI-OFFICE/blob/main/CHANGELOG.md).

## 5.2.0 (never published to npm)

Historical entry. Its host verification table overstated what had been tested; see each package README for the current status.

### Minor Changes

- # AI-OFFICE v5.1.0 - Hardening Release
  
  ## Overview
  Complete hardening release making AI-OFFICE's promises demonstrable across all 4 native hosts: OpenCode, Claude Code, Codex, and Antigravity (agy).
  
  ## Core Engine (ai-office-core)
  - **Session vs Execution state separation**: New `ExecutionStatus` type and `ExecutionResult` interface with proper status tracking
  - **Derived success**: `success` now computed from verified result (status=completed + exitCode=0 + valid output), never from session existence
  - **Idempotency**: Same event no longer creates duplicate tasks or incorporates same result twice
  - **Central process execution helper**: All 3 CLI adapters use shared helper with `shell:false`, configurable timeout, stdout/stderr limits, AbortSignal cancellation, process tree termination, real `timedOut` flag, exit code recording, secret redaction
  - **Scope centralization**: All adapter filesystem access routes through core sandbox (canonicalization, symlinks); removed weaker per-adapter checks
  - **External ID persistence**: Host thread/session/execution IDs persisted and distinguished from local AI-OFFICE IDs
  
  ## Adapters (all 4)
  - **Claude Code**: Fixed hooks (`PreToolUse`, `PostToolUse`, `Stop`) - now properly parse stdin JSON, validate fields, extract context/identifiers from state/event (not flags), respond with correct exit codes
  - **Codex**: Complete worker lifecycle (`codex exec --json --sandbox workspace-write`), local ID vs Codex thread differentiation, SessionStart hook test
  - **Antigravity**: `agy plugin validate --strict` support, `verify.mjs` Stop hook with `decision:"block"` format, Preview status (real-host pending)
  - **OpenCode**: Reference adapter, contract tests added, README corrected (13 methods)
  
  ## CLI (ai-office-cli)
  - **4-level installation status**: copied / registered / enabled / verified (vs old conflation)
  - **Atomic updates**: Replace only controlled subdirectory, purge retired components, transactional
  - **Path handling**: `~/` treated correctly, allowed destinations defined, others rejected
  - **Host verification**: `claude plugin list`, `codex plugin marketplace list`, `agy plugin validate` when binaries exist
  - **Skill injection**: `oficina` protocol/skill injected into Codex, Claude Code, Antigravity (was OpenCode-only)
  - **Command validation test**: Extracts commands from README code blocks and verifies against `--help`
  
  ## Tests & Evidence
  - Placeholder `expect(true).toBe(true)` tests replaced with real assertions
  - New unit tests: success=false with exit≠0, spawn error, timeout, cancellation, empty/invalid output; Claude hooks with real events; installers (invalid JSON, `~/`, update/purge); symlinks & absolute paths outside root
  - E2E matrix per host with explicit SKIP when binary missing
  - Benchmarks: invalid run marked, format bug fixed, simulated labeled
  - Coverage thresholds aligned with measured reality per package
  
  ## CI/CD & Publishing
  - `macos-latest` + Node 24 moved to nightly job with `continue-on-error`
  - Actions unified (v5, pinned by SHA), `semgrep ci` replaces discontinued action
  - `publish.yml`: only from release tags, requires green CI on same SHA, OIDC/trusted publishing only, provenance verification, workspace-derived matrix
  - Traffic Monitor removed (403s for 98 runs)
  - Overrides audited: dead removed, remaining justified in SECURITY.md
  - Changesets adopted for versioning/CHANGELOG
  
  ## Documentation (Phases 7-10 complete)
  - All secondary docs rewritten: SECURITY.md, THREAT_MODEL.md, SEGURIDAD-REPO.md, DEVELOPING.md, CONTRIBUTING.md, COMPATIBILITY.md, GARANTIAS.md, CODE_OF_CONDUCT.md, SUPPORT.md
  - README/ROOT: Honest host labels (OpenCode Stable, others Beta/Preview/Experimental per actual verification), privacy clarified, images fixed, badges live-only
  - Package READMEs: keywords, provenance, absolute links, honest status labels
  - Landing page: multi-host, EN/ES selector, no hardcoded counters
  - Social preview: multi-host, `npx ai-office-cli install`
  - MANUAL-STEPS.md: exact commands for registry, deprecation, OIDC, GitHub, releases, diffusion
  
  ## Removed
  - Cursor, Gemini, Grok hosts (code, config, CI, docs) - historical marked
  - Dashboard references (retired)
  - Duplicate root commands/agents folders (source of truth is `packages/ai-office-cli/assets/`)
  - `.agents/skills/` documented as vendorized, excluded from npm packages
  
  ## Host Verification Status
  | Host | Status | Evidence |
  |------|--------|----------|
  | OpenCode | **Stable** | Native plugin, all hooks work, full E2E verified |
  | Claude Code | **Beta** | Adapter complete, hooks implemented, unit tests pass, real-host pending |
  | Codex | **Beta** | Adapter complete, JSON-RPC lifecycle, unit tests pass, real-host pending |
  | Antigravity | **Preview** | Adapter complete, agy plugin validate, unit tests pass, real-host pending |

### Patch Changes

- Updated dependencies
  - ai-office-core@5.2.0
