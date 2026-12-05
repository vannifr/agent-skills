# Backlog — agent-skills (backlog-system)

Open werk volgens de conventie van backlog-system.

## Nu

- Skill-gebruik meten: 2026-12-03 analyse toont 0 Skill-aanroepen voor 11 van 12 skills (ci-hardening 1x grid-bot, ci-local-parity 1x liberatingstructures-be via bestandsread). Oorzaak-hypothese: globaal `off` + manifest `project-skills.json` dekt 2 van 12; kairos bewust uitgesloten.

## Volgende

- Herbeoordeel rond 2026-12-17 met `node scripts/skill-usage.mjs` en `session-stats` (afspraak agent-config: manifest nu niet uitbreiden, sessies kiezen zelf via de globale regel); voeg dan per projecttype toe wat echt gebruikt is.
- Per skill beslissen: aanzetten via manifest, samenvoegen of verwijderen als na 30 dagen nog 0 gebruik.
- Test-lagen en sharding generaliseren (verzoek software-factory 2026-12-04): uitbreiding van `ci-local-parity` (punt 8 must-fail-bewijs, lichte/zware laag, sharding max 2 met telling > 0, node_modules/npm-cache-hergebruik; detail in `references/`), geen nieuwe skill. Default: pas oppakken als de factory-versie met meetresultaat er is; evals/overlap.md bijwerken, niet publiceren.
- `ci-local-parity` punt 5 en 8 aanvullen (delta agent-config 2026-12-04, 4 rode pipelines; referenties `agent-config/scripts/verify-stamp.py`, `hook-lane.py`): (1) stempel ook `git ls-files -v` (alles behalve `H`) laten controleren, `status --porcelain` ziet assume-unchanged/skip-worktree niet; (2) pre-push controleert de boom van elke sha uit stdin, geen regels/verwijdering/onbekende sha = geen stempel; (3) stempel dekt alleen de boom, toestand buiten de boom blijft in pre-push, korte maximale leeftijd; (4) gewijzigde tests draaien in een verse clone op een ander pad. Default: samen met het test-lagen-item doen, generiek en zonder namen; must-fail-probes in `evals/simulation.md`.
- `ci-local-parity` en `ci-hardening`: vermeld dat een ongeldig forge-token (HTTPS: "could not read Username", hangende `git ls-remote`) in hooks en push-checks als eigen uitkomst wordt gemeld, met SSH-remote als uitweg voor eigen repo's (voorstel software-factory 2026-12-05, generiek houden, geen namen). Default: meenemen met de ci-local-parity-uitbreiding.

## Geblokkeerd

Geen.

## Gepland

Geen.

## Later

Geen.
