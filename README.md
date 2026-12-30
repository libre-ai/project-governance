# project-governance

Deux contrôles d'intégration continue réutilisables pour les dépôts Libre AI, et leurs règles communes : [`RULES.md`](RULES.md).

| Fourni | Ce que cela vérifie |
| --- | --- |
| `.github/workflows/reusable-licensing.yml` | signature `Signed-off-by` des commits, conformité REUSE, licence déclarée par les paquets |
| `.github/workflows/reusable-context-hygiene.yml` | aucun identifiant privé ni chemin propre à une machine |
| version publiée `toolchain-bun-1.4.0-canary.1-57f349f63` | archives de Bun téléchargées par les produits |

```yaml
jobs:
  licensing:
    uses: libre-ai/project-governance/.github/workflows/reusable-licensing.yml@<sha>
    with:
      tooling_ref: <même sha>
  context-hygiene:
    uses: libre-ai/project-governance/.github/workflows/reusable-context-hygiene.yml@<sha>
```

L'état antérieur du dépôt est sous l'étiquette git `avant-table-rase`.
