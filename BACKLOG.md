# Backlog — agent-skills (backlog-system)

Open work per the backlog-system convention.

## Now

None.

## Next

- [ ] **Resolve the duplicate `scripts/secret-scan.sh` (R14)** (C · context: dev)
  - Probleem: `scripts/secret-scan.sh` equals `skills/ci-hardening/references/secret-scan.sh`; the repo standard audit (R14) flags the pair. The copy is deliberate: CI runs the script and `scripts/secret-scan.test.mjs:9` asserts the two stay identical.
  - Meerwaarde: no duplicate file while CI keeps running the published script and the skill reference stays the single source.
  - Oplossing: make `scripts/secret-scan.sh` a symlink to the skill reference (or point `.woodpecker.yml` and the hooks at the reference) and drop the equality assertion at `scripts/secret-scan.test.mjs:9`; this touches `.woodpecker.yml` (protected path), so it needs the signature route or an owner decision.

## Blocked

None.

## Planned

- [ ] **Re-assess skill usage on 2026-12-17** (C · context: dev)
  - Probleem: the 2026-12-03 analysis showed 0 `Skill` calls for 11 of 12 skills; the hypothesis is that the global `off` setting plus the project manifest enables only 2 of 12 (one skill is deliberately excluded).
  - Meerwaarde: each skill has a recorded decision (enable via manifest, merge, or remove after 30 days of zero use), backed by `node scripts/skill-usage.mjs` output.
  - Oplossing: no action before 2026-12-17; then run `node scripts/skill-usage.mjs` and `session-stats`, add per project type only what is actually used (agreed with agent-config: do not extend the manifest before then). Source: usage analysis 2026-12-03.

## Later

None.
