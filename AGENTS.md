# Governance Canonical Agent Rules

## Moratorium (owner decision, 2026-12-29) — read this first

Kept: `project-governance`, `.github`, `schemas-and-contracts`, `issue-reporting`, `pipeau`; every other repository is retired.
Frozen: no new ADR, invariant, gate, workflow, brick, card field or repository. Allowed: removing, simplifying, fixing a
vulnerability or a false statement, work on a kept product. Every pull request here removes more lines than it adds; an
agent opens one only to remove. Exception: a written, dated owner decision in the pull request. Lifted when a kept product
has a user other than the owner who installed it and completed its main journey. Review date: 2027-03-31. Baseline of
2026-12-29: about 279,000 tracked lines, 32 workflows, 74 files under `docs/adr`.

## Authority

This repository is the **governance authority** of the Libre AI constellation (ADR-0020, general activation
2026-07-28) — the transverse layer's registry root: doctrine, invariants, ADRs, the LEXICON, the ecosystem index, the
project-card schema and fleet aggregator, ecosystem tooling, evidence, and the fleet gates. `schemas-and-contracts` is
the other transverse authority
(https://raw.githubusercontent.com/libre-ai/schemas-and-contracts/migrate/recover-code/AGENTS.md) and owns the
canonical contract authorities. Every product and satellite repository is responsible for its own perimeter; its state
lives in the `project.v1.yaml` card of its repository, aggregated and verified from here — never declared manually,
never duplicated.

Before acting, read `GOALS.md`, `STATUS.md`, `docs/decisions/INVARIANTS.md` and `docs/decisions/DECISION-REGISTER.md`.
`INVARIANTS.md` is exhaustive by construction: doctrine absent from it does not exist, whatever another document
asserts. `ecosystem/FORGOTTEN.yaml` is its counterpart for content (I-23, ADR-0019); its `recoverable_at` anchors
resolve in the hub archive (`libre-ai/libre-ai`), and `bun run check:forgotten` refuses both resurrection and
citation. The migration index (`ecosystem/migration-index.v1.yaml`, a copy of the hub's: it records the hub as
archived, with five paths still `pending` removal) is the functional inverse of forgetting: **migrated ≠ forgotten**.

## Stack

- Bun workspace, strict TypeScript, no application code: doctrine, schemas,
  gates and evidence tooling. No JavaScript source.
- One crate, `crates/ecosystem-engine`: the knowledge graph and the
  deterministic projection of `ecosystem/objects`, verified where it is held.
- `packages/classification` is the K2 reliability kernel, exported so a
  protected write path links it in its own process.

## Boundaries

- Contract authorities are canonical in `schemas-and-contracts` — never
  here.
- Product code, product specifications (`docs/apps/*`), qualification
  harnesses and brick tooling live in their product/satellite repositories.
- Proof must not depend on private implementation details.

## Naming

- Retired tooling names are never reused (I-04); `bun run check:names`
  enforces the list. Repository names are never invented:
  `docs/decisions/LEXICON.md` owns the canonical map. Retired brands are
  denied by the `doctrine-governance` workflow, which owns the exact list —
  do not copy that list into another document.

## Security

- Validate every external input. Never log secrets, tokens or PII. Secrets
  are runtime-only.
- No US hyperscaler dependency for application runtime or data. GitHub is
  the accepted code collaboration surface.

## Quality gates

Run `bun run check` (Bun floor, source policy, retired names, forgetting and
refusals registers, project cards, knowledge objects, objectives, specification
locks, licences, dead code, lint, typecheck, tests). Never hide a red test.

## Agents

- Read actual state before editing. Writing a skill: `docs/method/SKILLS-ANATOMY.md`.
- Stage files before running tree-walking gates (`git ls-files`-based scanners do not see untracked files).
- Never review mutable or uncommitted output in the authoring pass.
- Doctrine changes (ADRs, invariants, LEXICON) require role-separated technical review; the human owner retains the
  explicit control milestone — a doctrine merge is a signature.
- Owner-facing decision points follow ADR-0022 (I-24): restitute the decision context inline (short excerpt or a
  2–4-line decision summary plus its `path:line` source — never a bare pointer), present genuine choices as 2–4
  mutually exclusive options with consequences through the interactive question mechanism, and decide trivial or
  inferable choices alone, flagged in one line.
- Security > quality > performance > completeness.
