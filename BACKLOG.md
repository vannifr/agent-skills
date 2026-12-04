# Backlog — agent-skills (backlog-system)

Open werk volgens de conventie van backlog-system.

## Nu

- Skill-gebruik meten: 2026-12-03 analyse toont 0 Skill-aanroepen voor 11 van 12 skills (ci-hardening 1x grid-bot, ci-local-parity 1x liberatingstructures-be via bestandsread). Oorzaak-hypothese: globaal `off` + manifest `project-skills.json` dekt 2 van 12; kairos bewust uitgesloten.

## Volgende

- Herbeoordeel rond 2026-12-17 met `node scripts/skill-usage.mjs` en `session-stats` (afspraak agent-config: manifest nu niet uitbreiden, sessies kiezen zelf via de globale regel); voeg dan per projecttype toe wat echt gebruikt is.
- Per skill beslissen: aanzetten via manifest, samenvoegen of verwijderen als na 30 dagen nog 0 gebruik.
- Test-lagen en sharding generaliseren (verzoek software-factory 2026-12-04): uitbreiding van `ci-local-parity` (punt 8 must-fail-bewijs, lichte/zware laag, sharding max 2 met telling > 0, node_modules/npm-cache-hergebruik; detail in `references/`), geen nieuwe skill. Default: pas oppakken als de factory-versie met meetresultaat er is; evals/overlap.md bijwerken, niet publiceren.

## Geblokkeerd

Geen.

## Gepland

Geen.

## Later

Geen.
