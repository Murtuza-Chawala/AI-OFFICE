# ai-office-host-claudecode

## 5.6.1 - 2026-12-30

### Fixed
- Claude Code: every office tool failed with "hooks are not running" on a real host. The hook and the MCP server now use the same receipt folder.

## 5.6.0 - 2026-12-30

### Fixed
- Stricter read-only rule for MCP tools; truncated tripwire notice no longer asks to revert a note.

### Security
- The server accepts a caller only with a single-use receipt written by the hook.
- A failing hook blocks guarded calls (exit 2 and `onFailure: "block"`).
- The scope guard and role table are the ones in `ai-office-core`: unseated subagents are read-only, the coordinator cannot use worker tools, host config is protected while a run is open, and members cannot write through other MCP servers.

### Fixed
- A blocked `SubagentStop` no longer frees an agent slot.
- A new run drops the previous run's members and tickets.
- A helper is not released before it sends its findings, and help respects reserved slots.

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

## 5.4.1 - 2026-12-29

### Added
- Team rule: a worker that delivered its card does not leave while a teammate is working. The `SubagentStop` hook sends it to the card with the most acceptance criteria still without evidence, and tells that owner over the bus. It leaves when a queued card needs its slot.

### Fixed
- A late `PostToolUse` from a finished subagent no longer takes its parallel slot back.

## 5.4.0 - 2026-12-29

### Fixed
- `--gate` accepts smart quotes and escaped quotes, and reports a gate it cannot read.
- The gate waits while a background subagent is still running.
- `--maxtotal` counts subagents that actually started, a failed or hook-denied call frees its slot at once, and a call you deny at the prompt frees it after 60 seconds.
- The skill pointed to a `card.md` file that the engine never writes. It now points to `.oficina/state.json`.

## 5.3.0 - 2026-12-28

### Added
- `/ai-office:run` with `--maxagents`, `--maxtotal` and `--gate`, enforced by hooks.
- Install with `claude plugin marketplace add SOCRAMbt/AI-OFFICE`.

### Fixed
- The plugin ran a hook relative to the user's folder, which failed in every project.
- A plain `/run` command no longer starts an AI-OFFICE run.

### Removed
- The `/office` command and the session-start hook.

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

## 4.1.0

### Minor Changes

- cf5ffeb: Initial release of AI-OFFICE multi-platform architecture with Host Adapter Pattern.
  
  ## Features
  
  - **Core Engine**: Platform-agnostic agent orchestration (Office, OfficeFactory, State, Cards, Gates, Bus, Roster, Leases)
  - **Host Adapter Pattern**: Universal interface for platform integration (12 methods)
  - **6 Platform Adapters**: OpenCode, Cursor, Codex, Claude Code, Grok, Gemini
  - **Unified CLI**: `ai-office install|run|detect|config` with auto-detection
  - **AdapterFactory**: Auto-detection via env vars + dynamic registration
  - **Zero platform deps in core**: Only peerDependencies in adapters
  - **Backward compatible**: v2.ts thin wrapper maintains OpenCode compatibility
  
  ## Architecture
  
  ```
  packages/
  ├── ai-office-core/              # Core engine (zero platform deps)
  │   └── src/host/                # HostAdapter, AdapterFactory, PlatformType
  ├── ai-office-host-opencode/     # OpenCode adapter (v2.ts logic moved here)
  ├── ai-office-host-cursor/       # Cursor adapter (VS Code Extension API)
  ├── ai-office-host-codex/        # Codex adapter (JSON-RPC over stdio)
  ├── ai-office-host-claudecode/   # Claude Code adapter (Anthropic SDK)
  ├── ai-office-host-grok/         # Grok adapter (OpenAI-compatible)
  ├── ai-office-host-gemini/       # Gemini adapter (Google GenAI)
  ├── ai-office-cli/               # Unified CLI (Commander.js)
  ```
  
  ## Breaking Changes
  
  None - fully backward compatible with existing OpenCode plugin.
  
  ## Migration
  
  See `docs/migration-guide.md` for migration from OpenCode-only setup.

### Patch Changes

- Updated dependencies [cf5ffeb]
  - ai-office-core@4.1.0
