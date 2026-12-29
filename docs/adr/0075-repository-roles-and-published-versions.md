<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->

# ADR-0075 — Dépôts constructibles seuls, rôle lu dans l'inventaire, retrait d'un dépôt sous sauvegarde

- **Statut :** proposé — troisième rédaction, du 2026-12-29, reprise après deux revues indépendantes (commentaires de la pull request 340) qui jugeaient les deux premières « à reprendre ». La fusion de la pull request qui porte cet ADR vaut signature du propriétaire (ADR-0043). Rien de ce texte n'est en vigueur avant cette fusion.
- **Arbitrage :** Owner-arbitration: 2026-12-29 — réponses du propriétaire, en chat, à des questions structurées à options (ADR-0022/I-24) : « Go ; suivre les reco ; appeler le repo issue-reporting (pas constat) », puis, sur l'alternative « restreindre les décisions pour qu'elles respectent les invariants, ou amender ces invariants », « Le faire ». L'alternative n'ayant pas été tranchée nommément, cette rédaction retient la voie qui ne modifie aucun invariant ; le propriétaire peut demander l'autre.
- **Date de rédaction :** 2026-12-29
- **Portée :** le mécanisme de dépendance entre dépôts, l'appartenance d'un dépôt à l'organisation, la lecture de son rôle, le sort d'un dépôt sans consommateur, le retrait d'un dépôt, le recensement des contrôles de flotte.
- **Amende :** ADR-0020 §2.1 — une dépendance entre dépôts désigne de préférence une version publiée ; la référence git épinglée par SHA reste admise (D1). ADR-0042 §7, acte 3 — pour les deux dépôts qu'il archivait, « lisible et restaurable » se lit désormais sur une sauvegarde et non sur GitHub (D5).
- **Étend :** ADR-0009 §7 — l'inventaire, source de la topologie, devient aussi la source du rôle (D3).
- **N'amende pas :** ADR-0020 D2 (le hub archivé reste en place, D6) ; ADR-0020 §2.5 (les contrats consommés à la compilation restent vendorés octet pour octet sous contrôle de dérive : D1 ne les remplace pas par des paquets) ; ADR-0038 (privé d'abord) ; ADR-0039 (dépôt administratif privé).
- **Invariants :** aucun invariant n'est modifié. S'appliquent et bornent ce texte : I-02 (topologie multi-repository, inchangée) ; I-14 (les couches restent : D3 ne touche pas `layer`) ; I-19 (la consommation interne d'abord ; un besoin externe entre par sa capture : D4) ; I-23 (récupérabilité prouvée : D5, D6) ; I-26 (le contrôle de flotte des advisories reste dû sur tout dépôt vivant : D4) ; I-31 (`product-research`, exception nominative : D2) ; I-21, I-36 et I-37 (garde-fous exigés par invariant, hors du champ de D8).
- **N'autorise pas :** suppression de dépôt, changement de visibilité, publication de paquet, retrait ou affaiblissement d'un contrôle. Chacun de ces actes garde sa propre autorisation.

## Contexte

Mesures prises le 2026-12-29 sur les branches servies, après `git fetch` de chaque dépôt. Elles décrivent un état, pas une tendance.

- **Liens entre dépôts.** Au 2026-12-29, après conversion des liens vers le paquet de gouvernance dans onze dépôts (deux autres le consommaient déjà par référence git, soit treize), 90 entrées de manifeste désignent encore un dossier voisin par `file:../` : 37 dans une section de dépendances et 53 dans une section `overrides`, réparties dans dix dépôts. Elles portent sur onze paquets, dont neuf vivent dans un sous-dossier de leur dépôt ; les deux autres, le paquet de gouvernance et `@libre-ai/contracts-authority`, sont à la racine du leur. Sept dépendances passaient déjà par une référence git épinglée. ADR-0020 §2.1 retenait des dépendances git épinglées par SHA : la pratique a dérivé vers les dossiers voisins. Un premier comptage de cette session, qui ignorait les sections `overrides`, donnait 54 liens et dix paquets : il sous-estimait le chantier.
- **Conséquence observée.** Mesuré sur `collaborative-data-sync` avant sa conversion : dans un checkout isolé, `bun install --frozen-lockfile` échouait faute de trouver le paquet de gouvernance dans le dossier voisin `../project-governance`. Après conversion, ce dépôt s'installe seul. Un dépôt qui garde un autre lien `file:../` échoue de la même façon sur ce lien-là. `docs/LOCAL-COMPOSITION.md` le disait déjà : cloner une application puis installer ne suffit pas.
- **Consommateurs réels.** Recherche des imports dans les sources (approximative, par motif) : sur les neuf dépôts du groupe `components`, deux ont cinq dépôts consommateurs, un en a deux, deux ne sont importés que par ce dépôt, quatre ne sont importés par aucun autre dépôt.
- **Classements.** Le `role` de l'inventaire et le `kind` des fiches concordent sur les dix-huit dépôts de l'inventaire qui portent une fiche : à chaque rôle correspond un seul `kind`. Le `group` de `ecosystem/portfolio.v1.json` s'en écarte en deux endroits : `schemas-and-contracts`, de rôle `authority`, y est rangé dans `components` ; `database-policy-inspector`, de rôle `standalone-tool`, aussi. Quatre dépôts de l'inventaire qui portent une fiche sont absents du portfolio.
- **Maturité déclarée.** D'après les fiches, six dépôts sont `usable` ; aucun n'est de `kind: product`.

## Décisions

### D1 — Les dépôts restent séparés ; chacun se construit seul

Un dépôt s'installe et passe ses contrôles depuis un clone neuf, sans autre dépôt à côté de lui. Aucune dépendance `file:` ou `path`, section `overrides` comprise, ne sort du dépôt. Une dépendance entre dépôts désigne une version publiée ou, à défaut, une référence git épinglée (ADR-0020 §2.1, §2.5).

- **Mesure :** le nombre d'entrées de manifeste qui désignent un dossier voisin, compté sur les branches servies. Il est de 90 au 2026-12-29 ; la cible est 0.
- **Vérification :** dans un worktree isolé, `bun install --frozen-lockfile` réussit. Un contrôle de flotte qui refuse une entrée `file:` sortant du dépôt est à écrire ; tant qu'il n'existe pas, D1 est une cible et non une règle tenue.
- **Échéance :** aucune n'est fixée. La publication de paquets est reportée jusqu'à ce qu'un tiers en ait besoin (décision du propriétaire du 2026-12-29) ; d'ici là, seuls les liens convertibles en référence git épinglée sont traités.

Option écartée : un dépôt unique regroupant le socle et la doctrine. Elle supprimait les mêmes liens, mais recréait le hub démantelé par ADR-0020, élargissait le contexte que lit un agent et liait le sort de tous les paquets à une seule intégration continue.

### D2 — Appartenance : un dépôt de l'organisation est destiné à d'autres que son auteur

- **Critère vérifiable :** le dépôt a une entrée dans `ecosystem/repositories.v1.yaml` et une fiche `project.v1.yaml` dont le champ `statement.for` nomme un public autre que son auteur.
- **Exceptions nommées :** `product-research`, dépôt administratif privé sans fiche (I-31, ADR-0039) ; `.github`, profil de l'organisation ; `project-website`, application sans fiche ; `pi-harness-challenger`, déclaré transitoire et sans fiche ; `libre-ai`, hub archivé.
- **Hors du critère :** un distant privé de prépublication n'est pas encore un dépôt du portefeuille (ADR-0038 D1) ; le critère s'applique à lui le jour de son entrée dans l'inventaire.
- **Limite du critère :** il prouve qu'un public est nommé, pas qu'il est réel. Plusieurs fiches portent aujourd'hui une formule générique dans `statement.for` ; le contrôle ne les distingue pas.
- **Sens des dépendances :** aucun dépôt de l'organisation ne dépend d'un dépôt personnel de son propriétaire ; l'inverse est permis, comme pour tout tiers.
- **Décideur :** le propriétaire. L'entrée d'un dépôt reste l'acte que décrit ADR-0038 ; sa sortie suit D5.

La visibilité est indépendante de l'appartenance : ADR-0038 s'applique inchangé. Un dépôt public ne dépend jamais d'un dépôt privé.

### D3 — Le rôle d'un dépôt se lit à un seul endroit : l'inventaire

`ecosystem/repositories.v1.yaml` porte déjà un champ `role` pour chaque dépôt (`authority`, `reserved-product-home`, `reserved-application-home`, `active-application`, `satellite`, `standalone-tool`, `org-profile`, `administrative-private`, `hub`). Ce champ fait foi. Le `group` de `ecosystem/portfolio.v1.json` et le `kind` d'une fiche ne sont plus déclarés à part : ils se dérivent du rôle, ou un contrôle refuse qu'ils le contredisent. Aucun nom de rôle n'est créé. Le champ `layer` n'est pas touché (I-14).

- **Correspondance `role` → `kind`**, fermée, telle qu'observée le 2026-12-29 : `authority` → `authority` ; `reserved-application-home` → `application` ; `reserved-product-home` → `product` ; `satellite` → `satellite` ; `standalone-tool` → `tool`. Les rôles `active-application`, `org-profile`, `administrative-private` et `hub` n'ont pas de fiche.
- **Correspondance `role` → `group`**, pour un dépôt présent au portfolio : `authority`, `org-profile` et `active-application` → `project` ; `reserved-application-home` et `reserved-product-home` → `products` ; `satellite` → `components`. Les deux écarts du contexte sont à trancher par le propriétaire : corriger le `group`, ou inscrire l'exception dans cette table.
- **Sens des dépendances :** un produit (`reserved-product-home`, `reserved-application-home`, `active-application`) peut dépendre d'un `satellite` et d'une `authority` ; un `satellite` ne dépend pas d'un produit ; un produit ne dépend pas d'un autre produit ; un `standalone-tool` ne dépend d'aucun autre dépôt pour s'installer. Des liens contraires existent aujourd'hui, de satellite vers produit et de produit vers produit : ils sont à recenser et à corriger à la source, et ne sont pas admis par cette règle.
- **Vérification :** à écrire, dans le contrôle qui lit déjà l'inventaire et les fiches : il refuse un couple (`role`, `kind`) ou (`role`, `group`) absent des deux correspondances ci-dessus.

### D4 — Un satellite sans consommateur ne reçoit plus de travail nouveau

Un dépôt de rôle `satellite` qu'aucun autre dépôt n'importe est dit gelé : il ne reçoit plus de work package. Rien d'autre ne change pour lui : il reste une cible de la composition, ses propres contrôles et les contrôles de flotte, dont celui des advisories (I-26), continuent d'y tourner. Il est dégelé quand un produit le demande, ou quand un besoin externe capturé le demande (I-19).

- **Critère :** aucun import de ses paquets dans les sources d'un autre dépôt, mesuré par analyse des imports et non par motif.
- **Décideur :** le propriétaire, dépôt par dépôt, sur cette mesure. Aucun dépôt n'est gelé par cet ADR.

Deux dépôts ne sont fusionnés que sur preuve qu'ils changent ensemble.

### D5 — Retirer un dépôt : jamais sans sauvegarde vérifiée, jamais par cet ADR

Un dépôt archivé, hors le hub que D6 et ADR-0020 D2 maintiennent, n'a pas vocation à le rester : il est soit rendu à l'activité, soit retiré. Le retrait d'un dépôt est un acte du propriétaire, distinct de cet ADR, qui exige au préalable :

1. une recherche de son nom dans tout ce dépôt, écrits datés exceptés, et dans les manifestes et workflows des autres dépôts de l'inventaire, qui peuvent le consommer par référence git ; puis la correction de ce qu'elle trouve ;
2. un `git bundle` de toutes ses références, dont la restauration a été vérifiée ;
3. deux copies de ce bundle sur deux supports distincts.

**Régularisation.** `ai-practice-workbench` et `information-feed-filter` ont été supprimés le 2026-12-29, avant cette rédaction. ADR-0042 §7, acte 3, disait d'eux : « L'archivage n'est pas une suppression : un dépôt archivé reste lisible et restaurable. » La suppression contredisait cette phrase. Le présent ADR l'amende pour ces deux dépôts : ils restent restaurables depuis leur bundle, et l'import avec provenance que prévoit le même acte part de ce bundle. La condition 1 n'avait pas été remplie avant la suppression (la pull request 341 l'a rattrapée) ; la condition 3 ne l'est pas encore : les bundles existent en un seul exemplaire, sur un seul disque.

### D6 — Le hub archivé reste en place

`libre-ai/libre-ai` n'est pas supprimable en vertu de cet ADR. Les ancres `recoverable_at` de `ecosystem/FORGOTTEN.yaml` y résolvent (I-23). Sa suppression demanderait un ADR distinct, qui reloge d'abord ces ancres et prouve leur récupérabilité.

### D7 — Le dépôt `signalement` devient `issue-reporting`

Le dépôt a été renommé sur GitHub le 2026-12-29 ; l'ancienne adresse redirige. LEXICON §16 fixe ce nom et l'inventaire le porte depuis la pull request 341. Le nom de produit « Libre AI Signalement » (LEXICON §12.1) n'est pas tranché par cet ADR.

### D8 — Recenser les contrôles de flotte, sans en retirer aucun

Est appelé ici contrôle de flotte : un workflow de ce dépôt qui lit un autre dépôt, un workflow réutilisable de ce dépôt qu'un autre dépôt appelle, et une étape de `bun run check` que les dépôts consommateurs exécutent depuis le paquet de gouvernance. Un recensement, livré comme un rapport daté sous `docs/reports/`, liste chacun de ces contrôles avec l'invariant ou l'ADR qui l'exige, et, à défaut, une erreur réelle qu'il a empêchée depuis l'activation générale du 2026-07-28. Un contrôle exigé par un invariant reste dû, quoi que dise le recensement. Un contrôle qui n'a ni l'un ni l'autre est proposé au retrait par une pull request qui lui est propre, que le propriétaire signe ou refuse. Aucune proposition de retrait n'est recevable avant ce rapport ; aucune date n'est fixée pour lui. Cet ADR ne rend aucun contrôle optionnel.

Le recensement relève aussi le cas inverse, constaté le 2026-12-29 : une erreur réelle qu'aucun contrôle n'a vue. Trois exemples ouvrent la liste : les citations de ligne du modèle de menaces vers l'inventaire, décalées par un changement de l'inventaire ; le tableau du même document, qui compte un dépôt de moins que l'inventaire ; l'outil de contrôle avant publication, qui vise les chemins de l'ancien hub.

## Conséquences

1. Dix paquets sont à publier, ou à consommer autrement, pour que les dépôts qui les consomment se construisent seuls ; pour les contrats consommés à la compilation, la forme admise reste la copie vendorée sous contrôle de dérive (ADR-0020 §2.5), et la publication ne s'y substitue pas sans un amendement : `@libre-ai/contracts-authority`, `@libre-ai/contracts`, `@libre-ai/envelope`, `@libre-ai/web-platform`, `@libre-ai/testing`, `@libre-ai/ui`, `@libre-ai/data`, `@libre-ai/rgpd-kit`, `@libre-ai/auth-web`, `@libre-ai/policy-core-ref`. Le paquet de gouvernance se consomme par référence git épinglée : treize dépôts le font ; deux ne le font pas encore. Dans `application-development-toolkit`, l'outillage de gouvernance cherche son fichier de politique par rapport au dossier courant, ce que l'éditeur de liens `hoisted` de ce dépôt ne satisfait pas : la correction relève de l'outillage. Dans `ai-work-supervision`, le changement touche un manifeste imbriqué, hors de l'exemption `fleet-bump` : il demande un work package ou une classe d'exemption nouvelle.
2. `docs/LOCAL-COMPOSITION.md`, `.github/composition/` et `validate-composition.yml` perdent leur objet quand le dernier lien vers un dossier voisin a disparu. Ils restent en vigueur jusque-là.
3. Les trois contrôles que D1, D3 et D8 nomment sont à écrire ; aucun n'existe.
4. Les bundles des dépôts retirés sont à copier sur un second support (D5).
5. Les mentions datées de `libre-ai/signalement` dans ce dépôt (registre des générations, ADR, revues) et les attestations scellées qui nomment l'ancien dépôt ne se réécrivent pas.
6. L'import de `application-development-toolkit` vers `ai-work-supervision` contredit le sens de D3 et se corrige à la source.

## Limites

- Le comptage des consommateurs cité au contexte est une recherche par motif sur les sources ; D4 exige mieux avant de geler un dépôt.
- La publication de paquets n'a pas été essayée. Une dépendance git vers un paquet situé dans un sous-dossier de dépôt reste à qualifier avec Bun.
- Les deux revues indépendantes ont été faites par des sessions d'agent distinctes de l'auteur, sans relecture humaine. Cette troisième rédaction n'a pas été revue.
