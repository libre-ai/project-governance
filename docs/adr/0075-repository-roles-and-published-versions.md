<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->

# ADR-0075 — Rôle unique par dépôt, dépôts constructibles seuls et liés par versions publiées

- **Statut :** proposé — brouillon rédigé en session ; **à reprendre** : une revue indépendante du 2026-12-29 (commentaire de la pull request 340) relève que D4, D5, D6 et D8 touchent des invariants que l'en-tête ne nomme pas ; la fusion de la pull request qui le porte vaut signature du propriétaire (ADR-0043). Rien de ce texte n'est en vigueur avant cette fusion.
- **Arbitrage :** Owner-arbitration: 2026-12-29 — réponse du propriétaire, en chat, à huit questions structurées à options (ADR-0022/I-24) : « Go ; suivre les reco ; appeler le repo issue-reporting (pas constat) ». Les huit options retenues sont reproduites au § Décisions.
- **Date de rédaction :** 2026-12-29
- **Portée :** l'appartenance d'un dépôt à l'organisation, le classement des dépôts, le mécanisme de dépendance entre dépôts, le sort des dépôts sans consommateur et des dépôts archivés, le critère de maintien d'un contrôle de flotte.
- **Étend :** ADR-0020 §2.1 (dépendances entre dépôts épinglées) et ADR-0038 (privé d'abord).
- **Amende, à instruire avant fusion :** ADR-0020 D2 (le hub archivé devient supprimable sous condition, D6 ci-dessous) ; le classement porté par `ecosystem/portfolio.v1.json` (`group`) et par les fiches `project.v1.yaml` (`kind`, `layer`), remplacé par D3.
- **Invariants :** aucun invariant n'est modifié par ce brouillon. Les invariants touchés (I-04 pour le renommage, I-05 et I-16 pour la publication de paquets) sont à instruire par la revue à rôles séparés que toute modification de doctrine exige.
- **N'autorise pas :** suppression de dépôt, changement de visibilité, publication de paquet, modification d'un contrôle protégé. Chacun de ces actes garde sa propre autorisation.

## Contexte

Mesures prises le 2026-12-29 sur les branches servies, après `git fetch` de chaque dépôt. Elles décrivent un état, pas une tendance.

- **Liens entre dépôts.** Au 2026-12-29, après conversion des liens vers le paquet de gouvernance dans onze dépôts (deux autres le consommaient déjà par référence git, soit treize), 90 entrées de manifeste désignent encore un dossier voisin par `file:../` : 37 dans une section de dépendances et 53 dans une section `overrides`, réparties dans dix dépôts. Elles portent sur onze paquets, dont neuf vivent dans un sous-dossier de leur dépôt ; les deux autres, le paquet de gouvernance et `@libre-ai/contracts-authority`, sont à la racine du leur. Sept dépendances passaient déjà par une référence git épinglée. ADR-0020 §2.1 retenait des dépendances git épinglées par SHA : la pratique a dérivé vers les dossiers voisins. Un premier comptage de cette session, qui ignorait les sections `overrides`, donnait 54 liens et dix paquets : il sous-estimait le chantier.
- **Conséquence observée.** Mesuré sur `collaborative-data-sync` avant sa conversion : dans un checkout isolé, `bun install --frozen-lockfile` échouait faute de trouver le paquet de gouvernance dans le dossier voisin `../project-governance`. Après conversion, ce dépôt s'installe seul. Un dépôt qui garde un autre lien `file:../` échoue de la même façon sur ce lien-là. `docs/LOCAL-COMPOSITION.md` le disait déjà : cloner une application puis installer ne suffit pas.
- **Consommateurs réels.** Recherche des imports dans les sources (approximative, par motif) : sur les neuf dépôts du groupe `components`, deux ont cinq dépôts consommateurs, un en a deux, deux ne sont importés que par ce dépôt, quatre ne sont importés par aucun autre dépôt.
- **Trois classements.** Le `group` du portfolio, et les champs `kind` et `layer` des fiches, ne disent pas la même chose d'un même dépôt.
- **Maturité déclarée.** D'après les fiches, six dépôts sont `usable` ; aucun n'est de `kind: product`.

## Décisions

### D1 — Les dépôts restent séparés ; chacun se construit seul

Un dépôt s'installe et passe ses contrôles depuis un clone neuf, sans autre dépôt à côté de lui. Aucune dépendance `file:` ou `path` ne sort du dépôt. Une dépendance entre dépôts désigne une version publiée ou, à défaut, une référence git épinglée (ADR-0020 §2.1, §2.5).

Option écartée : un dépôt unique regroupant le socle et la doctrine. Elle supprimait les mêmes liens, mais recréait le hub démantelé par ADR-0020, élargissait le contexte que lit un agent et liait le sort de tous les paquets à une seule intégration continue.

### D2 — Appartenance : un dépôt est dans l'organisation s'il est destiné à d'autres que son auteur

Un dépôt de l'organisation accepte les règles de la flotte : licence, canal de sécurité, revue, fiche. Un dépôt qui n'est fait que pour son auteur n'a pas sa place dans l'organisation. L'organisation ne dépend jamais d'un dépôt qui lui est extérieur et personnel ; l'inverse est permis, comme pour tout tiers. L'entrée est une promotion délibérée. La sortie remplace l'archivage (D5).

La visibilité est indépendante de l'appartenance : ADR-0038 s'applique inchangé. Un dépôt public ne dépend jamais d'un dépôt privé.

### D3 — Un seul classement : le rôle

Chaque dépôt porte un rôle, et un seul : `product` (ce qu'un utilisateur reçoit), `foundation` (brique consommée par des produits), `rules` (doctrine et contrôles communs), `standalone` (outil qui ne dépend d'aucun autre dépôt, intégration continue comprise). Les dépendances vont de `product` vers `foundation` vers `rules`, jamais dans l'autre sens. Maturité et visibilité sont des attributs, pas des classes.

Les noms anglais de ces quatre rôles sont provisoires : le LEXICON les fixe.

### D4 — Un dépôt sans consommateur est gelé

Un dépôt `foundation` qu'aucun autre dépôt n'importe est gelé : il sort de la composition et des contrôles de flotte, et il est réactivé quand un produit le demande. Deux dépôts ne sont fusionnés que sur preuve qu'ils changent ensemble.

### D5 — Pas d'archive durable

Un dépôt archivé est soit une erreur, soit un dépôt à retirer. Le retrait se fait par sortie de l'organisation ou par suppression, après une sauvegarde complète (`git bundle` de toutes les références, restauration vérifiée).

### D6 — Le hub archivé est conservé jusqu'à la fin de la récupération

`libre-ai/libre-ai` reste en place tant qu'un dépôt sert son code depuis une branche `migrate/recover-code`. Les ancres `recoverable_at` (I-23) y résolvent. Sa suppression demande un acte distinct.

### D7 — Le dépôt `signalement` devient `issue-reporting`

Le dépôt a été renommé sur GitHub le 2026-12-29 ; l'ancienne adresse redirige. LEXICON §16 fixe ce nom et l'inventaire le porte depuis la pull request #341. Le nom de produit « Libre AI Signalement » (LEXICON §12.1) n'est pas tranché par cet ADR.

### D8 — Un contrôle de flotte cite une erreur qu'il a attrapée

Un contrôle de flotte qui ne peut citer aucune erreur réelle qu'il a empêchée devient optionnel. Le recensement est à faire.

## Conséquences

1. Dix paquets sont à publier pour que les dépôts qui les consomment se construisent seuls : `@libre-ai/contracts-authority`, `@libre-ai/contracts`, `@libre-ai/envelope`, `@libre-ai/web-platform`, `@libre-ai/testing`, `@libre-ai/ui`, `@libre-ai/data`, `@libre-ai/rgpd-kit`, `@libre-ai/auth-web`, `@libre-ai/policy-core-ref`. Le paquet de gouvernance se consomme par référence git épinglée : treize dépôts le font ; deux ne le font pas encore (`application-development-toolkit`, dont l'éditeur de liens `hoisted` ne pose pas le paquet là où ses scripts le cherchent, et `ai-work-supervision`, dont le changement demande un work package).
2. `docs/LOCAL-COMPOSITION.md`, `.github/composition/` et `validate-composition.yml` perdent leur objet quand le dernier lien `file:../` a disparu. Ils restent en vigueur jusque-là.
3. `ecosystem/portfolio.v1.json`, le schéma des fiches et le site sont à aligner sur D3 dans une même génération.
4. Les mentions datées de `libre-ai/signalement` dans ce dépôt (registre des générations, ADR, revues) et les attestations scellées qui nomment l'ancien dépôt ne se réécrivent pas.
5. L'import de `application-development-toolkit` vers `ai-work-supervision` contredit le sens de D3 et se corrige à la source.

## Limites

- Le comptage des consommateurs est une recherche par motif sur les sources ; il n'a pas la valeur d'une analyse syntaxique.
- La publication de paquets n'a pas été essayée. Une dépendance git vers un paquet situé dans un sous-dossier de dépôt reste à qualifier avec Bun.
- Ce brouillon n'a pas passé `bun run check` ni de revue à rôles séparés.
