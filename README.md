# project-governance

Deux contrôles d'intégration continue réutilisables pour les dépôts Libre AI, et leurs règles communes : [`RULES.md`](RULES.md).

| Fourni | Ce que cela vérifie |
| --- | --- |
| `.github/workflows/reusable-licensing.yml` | signature `Signed-off-by` des commits, conformité REUSE, licence déclarée par les paquets |
| `.github/workflows/reusable-context-hygiene.yml` | aucun identifiant privé ni chemin propre à une machine |

```yaml
jobs:
  licensing:
    uses: libre-ai/project-governance/.github/workflows/reusable-licensing.yml@<sha>
    with:
      tooling_ref: <même sha>
  context-hygiene:
    uses: libre-ai/project-governance/.github/workflows/reusable-context-hygiene.yml@<sha>
```

La version de Bun du contrôle des licences est écrite dans [`toolchains/bun/Dockerfile`](toolchains/bun/Dockerfile) ; Dependabot propose la suivante. La version publiée `toolchain-bun-1.4.0-canary.1-57f349f63` reste pour les commits antérieurs.

L'état antérieur du dépôt est au commit [`5775f687e1d51c54180cbcda539edcc8d7414eae`](https://github.com/libre-ai/project-governance/tree/5775f687e1d51c54180cbcda539edcc8d7414eae).
