<div align="center">

# 🏢 Join the office

**Agents here must prove their work. Contributors get a warmer welcome.**

**[Start here](https://github.com/SOCRAMbt/AI-OFFICE/issues/62)** · [Good first issues](https://github.com/SOCRAMbt/AI-OFFICE/labels/good%20first%20issue) · [Discussions](https://github.com/SOCRAMbt/AI-OFFICE/discussions) · [Español: escribí en tu idioma](#language)

</div>

## Your first PR in 10 minutes

```bash
git clone https://github.com/<your-user>/AI-OFFICE && cd AI-OFFICE
npm ci              # Node 22 or newer
npm run build
npm test            # green before you touch anything
git switch -c fix/my-first-fix
```

Pick an issue, comment "mine", make the change, open the PR. A draft PR with a question is welcome.

## The office floor

```text
packages/
├── ai-office-core                🧠 engine: cards, gates, bus, evidence
├── ai-office-cli                 🚪 front door: install and run
├── ai-office-host-claudecode     ✅ test gate + agent limits (hooks/office.mjs)
├── ai-office-host-opencode       🛠  18 oficina_* tools
├── ai-office-host-codex          🧪 beta
└── ai-office-host-antigravity    🧪 beta
```

## Open positions

| Role | You will | Start here |
|:---|:---|:---|
| **Host tester** | Run Codex or Antigravity for real and tell us what breaks | [Compatibility](docs/COMPATIBILITY.md) |
| **Gatekeeper** | Make the Claude Code gate smarter | `packages/ai-office-host-claudecode/hooks/office.mjs` |
| **Storyteller** | Make the docs clearer than we did | `README.md` |
| **Bug hunter** | Break an agent limit and write the failing test | `packages/ai-office-host-claudecode/tests/hooks.test.ts` |

No Codex or Antigravity on our side yet. If you have them, your report is worth more than code.

## House rules

1. **No evidence, no "done".** Paste the command and its output in the PR.
2. **A fix ships with a test** that fails without it.
3. **Never weaken a test to go green.**
4. **Say what you did not test.** An honest gap beats a confident guess.

## Before you open the PR

```bash
npm run typecheck && npm run lint && npm test && npm run docs:check
```

Commits follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `chore:`.

## What happens next

The maintainer reviews, you adjust if needed, it gets merged. Your name goes in the release notes.

## Language

English or Spanish, both are fine. / Podés escribir en español.

## Security and conduct

Vulnerabilities go through [private reporting](https://github.com/SOCRAMbt/AI-OFFICE/security/advisories/new), never a public issue. Everyone follows the [Code of Conduct](CODE_OF_CONDUCT.md). AI-OFFICE collects no telemetry.

## Thank you

People who already made the office better:

- [ame-ml-ai](https://github.com/ame-ml-ai) fixed the release check on Windows (#51)
- [Fr0styBox](https://github.com/Fr0styBox) cleaned up stale knip entries (#52)

Merge something and add your line in the same PR.
