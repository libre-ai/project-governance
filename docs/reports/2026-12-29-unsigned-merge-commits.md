<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->

# Commits de fusion sans signature du 2026-12-29

Constat mesuré le 2026-12-29. Même défaut que celui du 2026-11-17 (`docs/reports/2026-11-17-unsigned-merge-commits.md`), et même traitement : ces commits sont consignés ici, aucune branche servie n'est réécrite.

## Ce qui s'est passé

Six pull requests ont été fusionnées par `gh pr merge --merge` sans trailer dans le message, par un agent qui n'a regardé que les contrôles des pull requests et pas le run `ci` de la poussée. Le commit de fusion généré par la forge n'a pas de `Signed-off-by` ; le job « Licensing and contribution governance » du run `ci` de chaque poussée est rouge. Les commits des lots fusionnés portent leur signature.

## Commits concernés

`libre-ai/project-governance`, branche `migrate/recover-code` :

| Commit | Pull request |
| --- | --- |
| `ff1ad449caf3a49d7b2e8cf1505625e802bb03f0` | #341 |
| `84881929798582f0463a1f7e72a01320a146b485` | #342 |
| `bb4e38dd32ab88c1fde92c4f47bf9b7cbe23bb1d` | #343 |
| `c6f04c8c5319b2014d42cf38ed5409fdf73a2037` | #344 |
| `d040acf35bc2ffd9845a6f4c0aef1de78f4d27c7` | #345 |
| `e442efa645406ad1694e84a7eeace87e297a5255` | #346 |

## Conséquence

Ces six runs restent rouges dans l'historique des actions. La règle du rapport précédent n'a pas été lue avant de fusionner : `gh pr merge --merge --body "Signed-off-by: <nom> <adresse>"`. La pull request qui porte ce rapport est fusionnée ainsi.
