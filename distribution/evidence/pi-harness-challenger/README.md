# Corpus et rapports de `pi-harness-challenger` — copie de preuve

Copie, à l'octet, du corpus de cas et des rapports d'exécution du dépôt `pi-harness-challenger`. La brique `EXP-10` les cite comme preuve. Le dépôt d'origine existe et n'est pas archivé ; la révision copiée est `f66ead87dc0324f2c6758597d3c72f9f920ba68f`. La preuve est tenue ici pour ne pas dépendre de lui.

Comme le reste de `distribution/evidence/`, ce dossier prouve, il ne décide pas.

## Provenance

- Dépôt : `constantin-jais/pi-harness-challenger`, public. Il a porté le nom `libre-ai/pi-harness-challenger` jusqu'à son transfert vers le compte personnel du propriétaire (LEXICON §17).
- Commit : `f66ead87dc0324f2c6758597d3c72f9f920ba68f`, tête de sa branche par défaut au 2026-12-30. Le dernier commit qui touche ces fichiers est `30bcc96f1a590df61a7f9ddf1ed60faae2cfdb00` (2026-07-21).
- Licence : Apache-2.0, celle du dépôt d'origine (`LICENSES/Apache-2.0.txt`, déclarée dans `REUSE.toml`). Le dépôt d'origine ne porte ni fichier `NOTICE` ni mention de droit d'auteur.
- Copié : `evals/cases/phase-a.json` (31 cas) et les 14 rapports de `evals/reports/` que ces cas nomment, sous les mêmes chemins, pour que le champ `evidence` de chaque cas résolve depuis ce dossier.
- Transformation : aucune. Le formateur du dépôt ne passe pas sur ce dossier (`biome.json`).
- Données : le corpus déclare que « toutes les données sont factices » ; trois rapports portent `rawProviderOutputsRetained: false` ; d'autres rapports ne le disent qu'en texte libre ou n'en disent rien. Ces déclarations sont celles de la source, elles n'ont pas été contre-vérifiées ici.
- Collecte : exécution manuelle par le propriétaire, les 2026-07-20 et 2026-07-21 (champ `execution` du corpus, dates des rapports).

## Vérifier la copie

Les identifiants de blob git sont ceux du commit d'origine. Dans un clone du dépôt d'origine, puis ici :

```bash
git ls-tree -r f66ead87dc0324f2c6758597d3c72f9f920ba68f evals/cases evals/reports
git ls-files -s distribution/evidence/pi-harness-challenger/evals
```

La source liste seize fichiers, la copie quinze : les quinze paires (identifiant, chemin sous `evals/`) de la copie sont celles de la source, et le seul fichier absent est `reports/2026-07-20-pi-rpc-upstream-proposal.json`.

## Ce que ce dossier ne porte pas

- Le rapport `evals/reports/2026-07-20-pi-rpc-upstream-proposal.json` : aucun des 31 cas ne le nomme. Le rapport `2026-07-20-gondolin-spike.json` le nomme (`evidence`) : ce renvoi se lit au commit d'origine.
- Le code de la garde d'appels d'outil et celui de la passation : ils ne viennent pas dans ce dépôt.
- Les scripts, documents et jeux d'essai que les rapports nomment (`scripts/`, `docs/`, `experiments/`, `evals/fixtures/`) : ils se lisent au commit d'origine.
- Un rejeu : aucun cas n'a été réexécuté pour cette copie, et aucun second harnais ne s'y est mesuré.
