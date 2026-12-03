# Backlog — agent-skills (backlog-system)

Open werk volgens de conventie van backlog-system.

## Nu

- Skill-gebruik meten: 2026-12-03 analyse toont 0 Skill-aanroepen voor 11 van 12 skills (ci-hardening 1x grid-bot, ci-local-parity 1x liberatingstructures-be via bestandsread). Oorzaak-hypothese: globaal `off` + manifest `project-skills.json` dekt 2 van 12; content-os heeft een lokale kopie die afwijkt van de bron (kairos bewust uitgesloten).

## Volgende

- Lokale kopie in content-os (brand-first-impression) synchroniseren met de bron of vervangen door verwijzing (peer-eigendom: patch + melding; agent-config raakt hem niet aan; kairos valt buiten scope).
- Herbeoordeel rond 2026-12-17 met `session-stats`/transcripts (afspraak agent-config: manifest nu niet uitbreiden, sessies kiezen zelf via de globale regel); voeg dan per projecttype toe wat echt gebruikt is.
- Per skill beslissen: aanzetten via manifest, samenvoegen of verwijderen als na 30 dagen nog 0 gebruik.
- Gebruiksmeting herhalen met `scan.py`-aanpak, opslaan als script in `scripts/`.

## Geblokkeerd

Geen.

## Gepland

Geen.

## Later

Geen.
