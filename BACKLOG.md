# Backlog — agent-skills (backlog-system)

Open work per the backlog-system convention.

## Nu

Geen.

## Volgende

Geen.

## Geblokkeerd

Geen.

## Gepland

- [ ] **Re-assess skill usage on 2026-12-17** (C · context: dev)
  - Probleem: the 2026-12-03 analysis showed 0 `Skill` calls for 11 of 12 skills; the hypothesis is that the global `off` setting plus the project manifest enables only 2 of 12 (one skill is deliberately excluded).
  - Meerwaarde: each skill has a recorded decision (enable via manifest, merge, or remove after 30 days of zero use), backed by `node scripts/skill-usage.mjs` output.
  - Oplossing: no action before 2026-12-17; then run `node scripts/skill-usage.mjs` and `session-stats`, add per project type only what is actually used (agreed with agent-config: do not extend the manifest before then). Source: usage analysis 2026-12-03.

## Later

Geen.
