<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->

# Contributing to Libre AI

Shared rules and tools for checking contributions before sharing them: tool versions, declared licenses, secrets and personal data in Git-tracked files.

## Run the checks

Use the Bun version specified in `toolchains/`:

```sh
bun install --frozen-lockfile --ignore-scripts
bun run check
```

Reusable scripts live in `tools/quality/`. Their checks cover defined patterns; they do not replace code review or publication rights review.

The historical decision corpus has not been imported in full. Imported sources are recorded in the [migration record](docs/migration/source.json).

[Français](README.fr.md)

[Install and verify a local repository composition](docs/LOCAL-COMPOSITION.md).

## Product direction and consolidation

[Vision](docs/architecture/forge/VISION.md) · [Consolidation decision](docs/adr/2026-09-29-portfolio-consolidation.md) · [Forge design](docs/architecture/forge/README.md)

These documents distinguish accepted direction, design candidates and capabilities still awaiting qualification.

## Project status

<!-- libre-ai:project-status:begin -->
<!-- Section générée depuis project.v1.yaml — ne pas éditer à la main. -->

- Situation actuelle : Autorité de doctrine et d'outillage de flotte depuis le transfert tracé du 2026-10-07. Depuis le 2026-12-29, l'organisation garde cinq dépôts et ce dépôt est sous moratoire (tête de AGENTS.md) : on y retire, on n'y ajoute pas. Mesures du 2026-12-30 sur 5775f687 : 74 fichiers sous docs/adr ; l'inventaire déclare 7 entrées ; le gate d'épinglage lit 12 pins sur 3 des 5 cibles, 0 illisible, les trois dépôts consommateurs étant sur la même génération ; la conformité de contexte et la présentation de flotte tiennent (7 assertions chacune). Restent rouges la dérive d'inventaire (`capability-authorization`, archivé, visible sur GitHub et absent de l'inventaire) et la conformité Dependabot (`pipeau` sans `.github/dependabot.yml`).
- Maturité : usable
- Exposition : usable-verifiable
- Confiance : medium
- Preuves vérifiées le : 2026-12-30
- Avancement : 33,3 % du périmètre actuellement déclaré

<!-- libre-ai:project-status:end -->
