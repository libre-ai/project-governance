<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# ADR-0077 — Le gel de produit et le moratoire sont retirés ; tout ajout a un appelant ou un lecteur nommé

- **Statut :** proposé — la fusion de cette pull request vaut signature du propriétaire (ADR-0043).
- **Arbitrage :** Owner-arbitration: 2026-12-30 — décision du propriétaire en chat : « Dégager la notion de gel. C'était une erreur. On met une organisation au propre puis nettoyage liens et contenus. » ; puis « Go all » sur des choix à lettres, option A partout, dont : le gel et le moratoire sont retirés par un seul ADR, relu par un agent indépendant avant signature, et une seule règle remplace le moratoire, « tout ajout a un appelant ».
- **Date de rédaction :** 2026-12-30
- **Portée :** le gel de **produit** dans la doctrine, le moratoire écrit en tête d'`AGENTS.md` de ce dépôt et celui d'ADR-0042 §3, et la règle qui remplace le premier. Ne touche pas le verrouillage d'un dépôt avant sa première publication (ADR-0038 D5, I-30), ni les fichiers de verrouillage, ni les données scellées.
- **Connexes :** ADR-0038 (distant privé gelé, non modifié) ; ADR-0052 et ADR-0054 (leurs levées du moratoire d'ADR-0042 §3 sont sans objet ; les dépôts qu'elles ont admis restent admis) ; ADR-0076 (proposé, voir « ADR-0076 et D124 ») ; ADR-0067 (lecture de P15) ; ADR-0043 (signature par fusion).
- **Amende :**
  - ADR-0042 §1, `docs/adr/0042-product-vision-and-realization-method.md:44-45` et `:58-60` ; ADR-0042 §3, `:83-84` et `:87-103` ; ADR-0042 §7, `:166-167` ; ADR-0042, ligne « Autorise » de l'en-tête, `:11`.
  - ADR-0055, ligne « Amende », `docs/adr/0055-amend-adr-0042-signalement-unfrozen-p15-carrier.md:16-18` ; son D1, `:52-57` ; et sa première conséquence sur l'ordre, `:73-74`.
  - ADR-0063 D6, `docs/adr/0063-purist-stack-rust-everywhere-content-is-processed.md:79`.
  - ADR-0064 (proposé), `docs/adr/0064-brick-map-eleven-layers-derived-status.md:9` (mot « gel »), `:41` (D2, ligne « dégel » de la charte) et `:47` (D8).
- **Décision du registre :** D125, qui amende D52, D53 et D94.
- **Invariants :** aucun invariant modifié, ajouté ou retiré. **I-30** est le seul dont le texte parle d'un gel (« recontrôle du distant privé gelé ») : c'est le verrouillage en écriture d'un dépôt avant exposition, pas un gel de produit ; il reste mot pour mot (question C). S'appliquent sans changement : **I-17** (l'activation d'un dépôt produit reste un acte du propriétaire), **I-16** (un dépôt naît par activation), **I-08** (discipline de preuve), **I-27** (l'ordre entre dogfooding et audit de parité est interne à un produit : il reste), **I-19** (le dogfooding désigne le client prioritaire d'une brique, pas un ordre d'ouverture), **I-13** et **I-14** (« produit zéro » et portefeuille par couches ne créent aucune file), **I-24** (les questions de ce texte sont présentées par lots d'au plus quatre questions indépendantes, chacune avec son contexte et sa source). Aucun invariant ne portait le moratoire, et aucun ne porte la règle de D2 (question F).

## Vérification empirique

- **Non applicable.**
- **Motif :** aucune prémisse ne dépend d'un tiers ; la décision porte sur des textes de ce dépôt.

## Contexte

Le gel a été écrit comme un état des produits : certains étaient gelés, puis « sortaient du gel » un par un (ADR-0042 §1, ADR-0055, D52, D94), dans un ordre imposé (ADR-0042 §3, ADR-0063 D6, ADR-0064 D8). La tête d'`AGENTS.md` portait en plus un moratoire sur les ajouts à ce dépôt. Le propriétaire tient la notion de gel pour une erreur et remplace le moratoire par une règle qui porte sur l'utilité de chaque ajout.

## Décision

### D1 — Il n'y a pas de gel de produit, ni de moratoire ni de jalon qui retienne

Aucun produit n'est « gelé ». Un produit s'ouvre par décision du propriétaire, sans ordre imposé ni file d'attente. Aucun moratoire ne reste, sous aucune forme, et aucun jalon ne sert de condition : les jalons A′ à F′ décrivent des résultats et n'autorisent ni n'interdisent rien. La création d'un dépôt reste un acte du propriétaire. Ce qu'un produit doit prouver ensuite ne change pas.

Les clauses amendées se lisent ainsi. Le texte des ADR amendés n'est pas réécrit. La table du catalogue d'ADR-0042 §1, les descriptions de la fabrique, de P01 et de P04 au §3, D1 à D5 d'ADR-0063 et le reste de chaque clause qui ne figure pas à la colonne du milieu restent en vigueur ; la ligne P15 se lit sous ADR-0067.

| Clause | Ne se lit plus | Reste en vigueur mot pour mot |
| --- | --- | --- |
| ADR-0042, « Autorise » | « la sortie du gel de P02, P07, P33 et P39 » | « l'ouverture des PR du §7 une fois leurs préconditions remplies » |
| ADR-0042 §1, catalogue | « P02, P07, P33 et P39, gelés jusqu'ici, sortent du gel et prennent leur place dans l'ordre du §3. » | « Tous les produits de la table sont dans le périmètre ; aucun n'est exclu par un argument d'effort. » |
| ADR-0042 §1, hors catalogue | « et gelés » ; « dont le gel est décidé mais dont la fiche n'est pas modifiée par cet ADR » | « Hors catalogue » ; « Carrière (fiche gelée en `idea` le 2026-10-08, `libre-ai/carriere#11`) » ; « Travel Planner » |
| ADR-0042 §3, moratoire | « Aucun nouveau dépôt n'est créé avant B′ (**moratoire**). Il est levé domaine par domaine, par ADR (§7). » | « La roadmap prend la forme A′-F′ » ; « Chaque clôture de jalon publie un rapport public daté de ses enseignements, référencé depuis `project-website`. » |
| ADR-0042 §3, ordre | « Ordre de réalisation, par dépendances » ; « en parallèle de la fabrique » ; « en avance de leur domaine, parce que d'autres produits en dépendent » ; « les autres produits suivent les produits nommés de leur domaine » | « Aucun agent réel n'est lancé par la fabrique avant que C0 soit vert, et tout agent qu'elle lance ensuite passe par le confinement » ; « relecture de la spécification v1, puis vague de revue, puis spécification v2. Aucun code avant » ; « Chaque dépôt a un seul propriétaire à la fois, et ce verrou est vérifié avant toute écriture. » |
| ADR-0042 §7 | « Le moratoire du §3 est levé domaine par domaine, par ADR. » | « Un domaine a **au plus un dépôt produit**, créé ou réaffecté quand le premier produit du domaine entre en réalisation. Un dépôt existant est réaffecté avant qu'un nouveau soit créé. » |
| ADR-0055, « Amende » | « ordre du §3, jalon B′ et moratoire de création de dépôt » | « Le reste d'ADR-0042 est inchangé : catalogue » |
| ADR-0055 D1 | « Il sort du gel : » ; « Le moratoire de création de dépôt ne s'applique pas : le dépôt existe. » ; « la sortie du gel de `signalement` » | « Capture & Relay (`signalement`) est le dépôt porteur de **P15** » ; « ses lots reprennent pour livrer la v1.0 décrite dans son dépôt » |
| ADR-0055, conséquences | « L'ordre de réalisation d'ADR-0042 §3 ne change pas : la fabrique et B′ restent prioritaires. » | « `signalement` avance en parallèle, sur son propre dépôt, sans créer de dépôt. » |
| ADR-0063 D6 | « Le premier produit qui atteint « prototypé » sous cette pile est P02 » et « P15 suit », comme ordre ; « Aucun autre produit ne sort du gel avant. » | « décision du propriétaire du 2026-11-09 (« P02 information-watch » comme première preuve) » |
| ADR-0064, « Amende » | « et de leur gel » | « le catalogue d'ADR-0042 reste la source de leur liste » ; « la carte en est la projection vérifiée » |
| ADR-0064 D2 | « dégel » | « valeur, pour qui » ; « abandon, refus » |
| ADR-0064 D8 | « La première brique `produit` qui doit atteindre `prototypee` est `PRD-02` » ; « P15 (`signalement`) est la seconde » ; « et ne bouge qu'à cette preuve » | « Le compteur « produits prototypés » vaut 0 aujourd'hui » |
| D52 | « P02, P07, P33 et P39 sortent du gel » ; « gelés » | « Le catalogue d'applications est la table d'ADR-0042 §1, par domaines thématiques à l'intérieur des couches » ; « Capture & Relay est une capacité de P15 » |
| D53 | « aucun nouveau dépôt avant B′, moratoire levé domaine par domaine par ADR » ; « fabrique en parallèle de P01-P04, P06, P37 et P38 en avance de leur domaine » | « Roadmap A′-F′ » ; « aucun agent réel lancé par la fabrique avant C0 vert » |
| D94 | « sort du gel posé par ADR-0042 §1 » ; « sans attendre B′ » ; « l'ordre d'ADR-0042 §3, le jalon B′ et le moratoire restent inchangés » | « est le seul dépôt porteur de P15 » ; « `ai-work-supervision` relève de la fabrique et ne porte aucune application du catalogue, P15 comprise » |

- **Critère :** la fusion est faite, et aucune décision d'ouverture ni aucune revue n'oppose à un produit ou à un dépôt un gel, un moratoire, un rang ou un jalon. Une ouverture se constate par une décision datée du propriétaire, et par rien d'autre.
- **Décideur :** le propriétaire.

### D2 — Le moratoire est retiré ; tout ajout a un appelant

La section « Moratorium » d'`AGENTS.md` est retirée en entier : la liste des dépôts gardés et retirés, les objets gelés et les actes admis, la règle du solde de lignes et son exception, sa condition de levée, sa revue et sa base de mesure. Aucune de ces phrases ne reste.

Une règle la remplace, dans ce dépôt : **tout ajout (outil, contrôle, workflow, brique, document en vigueur) a un appelant ou un lecteur nommé, sinon il n'entre pas.** Un appelant est ce qui l'exécute ou l'importe ; un lecteur est la personne, le rôle ou la procédure d'agent qui le lit pour agir. L'ajout et son propre test ne sont ni l'un ni l'autre.

Retirer la liste des dépôts ne rouvre aucun dépôt retiré : un archivage, une suppression ou une création restent des actes du propriétaire.

- **Critère :** la pull request qui ajoute nomme, pour chaque ajout, son appelant (chemin) ou son lecteur ; le relecteur l'ouvre et le constate. Un ajout sans l'un des deux, ou dont le nom cité n'existe pas, n'est pas fusionné. Et `grep -ci moratorium AGENTS.md` répond `0`.
- **Constat de conformité :** le relecteur à rôle séparé, qui dit pour chaque ajout si le critère tient et ne décide rien.
- **Décideur :** le propriétaire, par la fusion.

## ADR-0076 et D124

ADR-0076, proposé, porte une ligne « Moratoire », et son entrée de registre D124 dit « exception au moratoire du 2026-12-29 pour ce seul ADR ». Cet ADR ne réécrit ni l'une ni l'autre.

- **ADR-0076 signé avant celui-ci :** la ligne et la mention disent pourquoi le texte a été admis. À la fusion du présent ADR, elles ne sont plus qu'un fait passé et ne posent aucune règle.
- **ADR-0076 signé après celui-ci :** même lecture dès sa fusion ; aucune exception n'est plus requise pour l'admettre, et ces mots n'en font renaître aucune.

Dans les deux cas, les autres mentions qu'ADR-0076 fait du moratoire sont des motifs passés, et sa réserve « Inchangés : l'ordre des produits d'ADR-0042 §3 » dit ce qu'ADR-0076 ne modifie pas, sans rétablir cet ordre. Aucune décision d'ADR-0076 sur les plateformes n'est changée.

## Ce que cet ADR n'autorise pas

- Retirer ou renommer une brique, un champ, un outil, un contrôle ou une page : c'est un travail à part, après signature.
- Créer, archiver, supprimer, renommer ou publier un dépôt ; activer un produit sans décision du propriétaire.
- Lever le verrouillage d'un dépôt avant sa première publication (ADR-0038 D5, I-30).
- Lancer un agent réel par la fabrique avant que C0 soit vert ; écrire du code P40 avant sa spécification v2 ; évaluer un gate de parité hors d'I-27.
- Ouvrir un produit : aucun n'est ouvert, nommé premier ou écarté par ce texte.
- Appliquer la règle de D2 à un autre dépôt, ou en faire un invariant ou un gate.

## Conséquences

Travail rendu dû, qu'aucune ligne de cet ADR n'exécute :

- la brique GOV-03 « Dégel et retrait de produit » perd sa moitié « dégel » et garde le retrait ;
- le champ `charte.degel` du schéma `brique.v1`, de ses vecteurs, des deux chartes (`PRD-02`, `PRD-15`), de FAB-02 et de la page vision (« Fait de dégel ») cesse de porter ce nom (question B) ;
- les textes de briques qui décrivent un gel de produit (FAB-02, FAB-05, GOV-03, PAS-04, PRD-02, PRD-15, PUB-02) et le « gel » comme mode de retrait (PLT-06) sont mis au propre ;
- les fiches qui citent le moratoire (GOV-03, PRD-02) cessent de le présenter comme en vigueur ;
- la page `distribution/vision/index.html` est régénérée par sa pull request à part (ADR-0074).

Les mots « gel », « gelé » ou « frozen » restent là où ils ne désignent pas l'état d'un produit : verrou de dépendances, objets immuables en code, preuves et attestations passées, seuils fixés avant une mesure, journaux et registres d'histoire.

## Alternatives rejetées

| Option | Motif |
| --- | --- |
| Garder le gel et le lever produit par produit | C'est l'état que le propriétaire tient pour une erreur. |
| Garder le moratoire avec ses exceptions écrites | Remplacé par le propriétaire par une règle unique sur l'utilité de l'ajout. |
| Un gate qui vérifie l'appelant | Un ajout que la décision ne demande pas ; le relecteur ouvre le chemin nommé. |

## Questions au propriétaire

Rien ici n'est décidé. Chaque question se tranche par une lettre ; une réponse libre reste possible. Deux lots : le second attend les réponses du premier.

### Lot 1

**G. Qu'est-ce qui suffit pour qu'un ajout entre ?** La décision citée dit « tout ajout a un appelant » (ligne « Arbitrage ») ; D2 écrit « un appelant ou un lecteur nommé » (section « D2 » ci-dessus).
- (a) « Appelant » seul : un document en vigueur compte comme appelé quand un contrôle, un index ou un autre document en vigueur le cite ; un lecteur nommé ne suffit plus.
- (b) « Appelant ou lecteur nommé », comme écrit : un document lu par une personne ou un rôle entre sans être cité.

**B. Que devient le fait observable écrit sous « dégel » dans les chartes ?** ADR-0064 D2 : « `charte` (pour la couche `produit` : valeur, pour qui, dégel, abandon, refus […]) » (`docs/adr/0064-brick-map-eleven-layers-derived-status.md:41`).
- **(a) Il reste, sous un nom de preuve (« fait de preuve ») (recommandé) :** le critère de résultat de P02 et P15 est conservé ; le schéma change de nom de champ.
- (b) Il est retiré : la charte tient en quatre lignes, et le résultat attendu ne se lit plus que dans la fiche de dépôt.

**C. Le verrouillage d'un dépôt avant sa première publication est-il un « gel » à retirer ?** I-30 : « recontrôle du distant privé gelé immédiatement avant visibilité » (`docs/decisions/INVARIANTS.md:36`).
- **(a) Non (recommandé) :** c'est une protection de publication ; rien ne change.
- (b) Le garder sous le mot « verrouillé » : réécrire I-30 et ADR-0038 par un ADR à part.
- (c) Retirer le verrouillage lui-même : réécrire I-30 ; la preuve d'égalité avant exposition est affaiblie.

**D. Où s'écrit la carte des dépôts gardés, archivés et supprimés, que le bloc retiré d'`AGENTS.md` portait en partie ?** Il disait : « every other repository is retired » (`AGENTS.md`, section « Moratorium » de la base).
- **(a) Dans l'inventaire, à mesure que chaque acte est fait (recommandé) :** aucun second lieu.
- (b) Dans une entrée du registre des décisions dès maintenant.

### Lot 2

**E. L'ouverture d'`issue-reporting`, premier produit, s'inscrit-elle au registre ?** Une ouverture se constate par une décision datée du propriétaire (critère de D1). Aucun second produit n'est désigné.
- **(a) Oui, par une entrée au registre (recommandé) :** l'ouverture se lit dans le dépôt.
- (b) Non : la réponse en chat suffit.

**F. La règle de D2 devient-elle un invariant ?** « Ce qui ne figure pas ici n'est pas doctrine » (`docs/decisions/INVARIANTS.md:3`). Se pose après G, qui fixe la phrase.
- **(a) Non (recommandé) :** elle reste une règle de ce dépôt, dans `AGENTS.md`, comme le moratoire l'était ; le registre des invariants la tient alors pour hors doctrine.
- (b) Oui, pour ce dépôt : un invariant nouveau, dans la pull request qui le signe.
- (c) Oui, pour toute l'organisation : même chose, et chaque dépôt la reprend.

## Source

Décision du propriétaire en chat, le 2026-12-30, citée à la ligne « Arbitrage ». Lectures de l'agent, à renverser avant signature si elles sont fausses : « sans ordre imposé ni file d'attente » atteint les ordres d'ouverture d'ADR-0042 §3, d'ADR-0063 D6 et d'ADR-0064 D8 ; « le moratoire est retiré » atteint aussi celui d'ADR-0042 §3 (D53), en entier ; un ordre d'étapes à l'intérieur d'un produit n'en est pas un ; la règle de l'appelant vaut là où le moratoire valait, c'est-à-dire dans ce dépôt ; l'ajout et son propre test ne comptent pas comme appelant.

## Vérification

- `grep -ci moratorium AGENTS.md` répond `0`, et `grep -n "ADR-0077" AGENTS.md` répond la règle.
- `grep -n "^| D125 " docs/decisions/DECISION-REGISTER.md` répond une ligne qui cite ADR-0077.
- `grep -l "ADR-0077" docs/adr/0042-* docs/adr/0055-* docs/adr/0063-* docs/adr/0064-*` répond les quatre fichiers.
- `bun run check:adr-supersession` et `bun run check:doctrine` passent.
