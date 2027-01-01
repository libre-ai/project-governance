# project-governance

Deux contrôles d'intégration continue réutilisables pour les dépôts Libre AI, et leurs règles communes : [`RULES.md`](RULES.md). La stack est dans [`STACK.md`](STACK.md), la stratégie dans [`STRATEGIE.md`](STRATEGIE.md).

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

Le second contrôle lit les fichiers texte de l'index et refuse un dossier personnel : `/home/<nom>`, `/Users/<nom>`, le dossier de `root`, `C:\Users\<nom>`. Le même texte dans une URL, un chemin relatif ou derrière une variable n'est pas refusé.

- Une ligne dont le contenu porte `allow-local-path` est exemptée et comptée. Le nom du fichier n'exempte rien.
- Un lien symbolique est refusé si sa cible est absolue, si elle sort du dépôt, ou si elle remonte (`..`) après un nom de dossier. Un lien n'a pas d'exemption.
- Un `.gitattributes` ne retire aucun fichier de la lecture.
- Un fichier qui contient un octet nul n'est pas lu ; il est nommé dans la sortie (`not read: …`). S'il commence par une marque d'ordre d'octets UTF-16, il est refusé. Un fichier UTF-16 sans cette marque est nommé, pas refusé : c'est un trou connu.
- Il imprime ce qu'il a lu : entrées suivies, fichiers texte et lignes, liens, fichiers vides, entrées non lues. Ces compteurs somment.
- Il échoue s'il n'a lu aucun fichier texte ou si `git` n'a pas pu lire.

Sa tâche s'appelle `No private identifiers or machine-local paths` : ce nom est un contrôle obligatoire dans les dépôts appelants et ne change pas. Les identifiants privés ne sont pas vérifiés ici : leur liste ne peut pas figurer dans un dépôt public.

## Signature des commits

Le contrôle lit la ligne `Signed-off-by` du message : c'est une déclaration de l'auteur, pas une authentification. Il ne prouve ni l'identité de l'auteur ni celle du committer.

## Essais

```sh
timeout 300 bun test
```

Les essais exécutent les scripts tels qu'ils sont écrits dans les deux fichiers de workflow, sur des dépôts jetables.

## Bun

La version de Bun du contrôle des licences et des essais est écrite dans [`toolchains/bun/Dockerfile`](toolchains/bun/Dockerfile) ; Dependabot propose la suivante. La version publiée `toolchain-bun-1.4.0-canary.1-57f349f63` reste pour les commits antérieurs.

L'état antérieur du dépôt est au commit [`5775f687e1d51c54180cbcda539edcc8d7414eae`](https://github.com/libre-ai/project-governance/tree/5775f687e1d51c54180cbcda539edcc8d7414eae).
