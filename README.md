# project-governance

Deux contrôles d'intégration continue réutilisables pour les dépôts Libre AI, et leurs règles communes : [`RULES.md`](RULES.md).

| Fourni | Ce que cela vérifie |
| --- | --- |
| [`.github/workflows/reusable-licensing.yml`](.github/workflows/reusable-licensing.yml) | signature `Signed-off-by` des commits, conformité REUSE, licence déclarée par les paquets |
| [`.github/workflows/reusable-context-hygiene.yml`](.github/workflows/reusable-context-hygiene.yml) | aucun chemin propre à une machine, aucun lien symbolique absolu |

```yaml
jobs:
  licensing:
    uses: libre-ai/project-governance/.github/workflows/reusable-licensing.yml@<sha>
    with:
      tooling_ref: <même sha>
  context-hygiene:
    uses: libre-ai/project-governance/.github/workflows/reusable-context-hygiene.yml@<sha>
```

## Chemins propres à une machine

Le second contrôle lit les fichiers texte suivis et refuse un dossier personnel : `/home/<nom>`, `/Users/<nom>`, le dossier de `root`, `C:\Users\<nom>`. Il refuse aussi un lien symbolique dont la cible est absolue. Le même texte dans une URL, un chemin relatif ou derrière une variable n'est pas refusé.

- Une ligne qui porte `allow-local-path` est exemptée et comptée. Un lien symbolique n'a pas d'exemption.
- Il imprime ce qu'il a lu : entrées suivies, fichiers texte et lignes, liens, entrées non lues (binaires, vides, sous-modules).
- Il échoue s'il n'a rien lu ou si `git` n'a pas pu lire.

Sa tâche s'appelle `No private identifiers or machine-local paths` : ce nom est un contrôle obligatoire dans les dépôts appelants et ne change pas. Les identifiants privés ne sont pas vérifiés ici : leur liste ne peut pas figurer dans un dépôt public.

## Essais

```sh
timeout 300 bun test
```

Les essais exécutent les scripts tels qu'ils sont écrits dans les deux fichiers de workflow, sur des dépôts jetables.

## Bun

La version de Bun du contrôle des licences et des essais est écrite dans [`toolchains/bun/Dockerfile`](toolchains/bun/Dockerfile) ; Dependabot propose la suivante. La version publiée `toolchain-bun-1.4.0-canary.1-57f349f63` reste pour les commits antérieurs.

L'état antérieur du dépôt est au commit [`5775f687e1d51c54180cbcda539edcc8d7414eae`](https://github.com/libre-ai/project-governance/tree/5775f687e1d51c54180cbcda539edcc8d7414eae).
