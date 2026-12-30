<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# ADR-0077 — Le gel de produit et le moratoire sont retirés ; tout ajout a un appelant ou un lecteur nommé

- **Statut :** proposé — la fusion de cette pull request vaut signature du propriétaire (ADR-0043).
- **Arbitrage :** Owner-arbitration: 2026-12-30 — décision du propriétaire en chat : « Dégager la notion de gel. C'était une erreur. On met une organisation au propre puis nettoyage liens et contenus. » ; puis « Go all » sur des choix à lettres, option A partout, dont : le gel et le moratoire sont retirés par un seul ADR, relu par un agent indépendant avant signature, et une seule règle remplace le moratoire, « tout ajout a un appelant ».
- **Date de rédaction :** 2026-12-30
- **Portée :** le gel de **produit** dans la doctrine, le moratoire écrit en tête d'`AGENTS.md` de ce dépôt, et la règle qui le remplace. Ne touche pas le verrouillage d'un dépôt avant sa première publication (ADR-0038 D5, I-30), ni les fichiers de verrouillage, ni les données scellées.
- **Connexes :** ADR-0038 (distant privé gelé, non modifié) ; ADR-0052 et ADR-0054 (levées passées du moratoire d'ADR-0042 §3, conservées comme faits) ; ADR-0067 (lecture de P15) ; ADR-0043 (signature par fusion).
- **Amende :**
  - ADR-0042 §1, `docs/adr/0042-product-vision-and-realization-method.md:44-45` et `:58-60` ; ADR-0042 §3, `:83-84` et `:87-103` ; ADR-0042 §7, `:166-167` ; ADR-0042, ligne « Autorise » de l'en-tête, `:11`.
  - ADR-0055 D1, `docs/adr/0055-amend-adr-0042-signalement-unfrozen-p15-carrier.md:52-57`, et sa première conséquence sur l'ordre, `:73-74`.
  - ADR-0063 D6, `docs/adr/0063-purist-stack-rust-everywhere-content-is-processed.md:79`.
  - ADR-0064 (proposé), `docs/adr/0064-brick-map-eleven-layers-derived-status.md:9` (mot « gel »), `:41` (D2, ligne « dégel » de la charte) et `:47` (D8).
- **Décision du registre :** D125, qui amende D52, D53 et D94.
- **Invariants :** aucun invariant modifié, ajouté ou retiré. **I-30** est le seul dont le texte parle d'un gel (« recontrôle du distant privé gelé ») : c'est le verrouillage en écriture d'un dépôt avant exposition, pas un gel de produit ; il reste mot pour mot (question C). S'appliquent sans changement : **I-17** (l'activation d'un dépôt produit reste un acte du propriétaire), **I-16** (un dépôt naît par activation), **I-08** (discipline de preuve), **I-27** (l'ordre entre dogfooding et audit de parité est interne à un produit : il reste), **I-19** (le dogfooding désigne le client prioritaire d'une brique, pas un ordre d'ouverture), **I-13** et **I-14** (« produit zéro » et portefeuille par couches ne créent aucune file). Aucun invariant ne portait le moratoire, et aucun ne porte la règle de D2 (question F).

## Vérification empirique

- **Non applicable.**
- **Motif :** aucune prémisse ne dépend d'un tiers ; la décision porte sur des textes de ce dépôt.

## Contexte

Le gel a été écrit comme un état des produits : certains étaient gelés, puis « sortaient du gel » un par un (ADR-0042 §1, ADR-0055, D52, D94), dans un ordre imposé (ADR-0042 §3, ADR-0063 D6, ADR-0064 D8). La tête d'`AGENTS.md` portait en plus un moratoire sur les ajouts à ce dépôt. Le propriétaire tient la notion de gel pour une erreur et remplace le moratoire par une règle qui porte sur l'utilité de chaque ajout.

## Décision

### D1 — Il n'y a pas de gel de produit

Aucun produit n'est « gelé ». Un produit s'ouvre par décision du propriétaire, sans ordre imposé ni file d'attente : son ouverture n'attend ni un jalon, ni un autre produit, ni la levée d'un moratoire. Ce que le produit doit prouver ensuite ne change pas.

Les clauses amendées se lisent ainsi. Le texte des ADR amendés n'est pas réécrit.

| Clause | Ne se lit plus | Reste en vigueur mot pour mot |
| --- | --- | --- |
| ADR-0042, « Autorise » | « la sortie du gel de P02, P07, P33 et P39 » | « l'ouverture des PR du §7 une fois leurs préconditions remplies » |
| ADR-0042 §1, catalogue | « P02, P07, P33 et P39, gelés jusqu'ici, sortent du gel et prennent leur place dans l'ordre du §3. » | « Tous les produits de la table sont dans le périmètre ; aucun n'est exclu par un argument d'effort. », et la table |
| ADR-0042 §1, hors catalogue | les mots « et gelés » et « dont le gel est décidé mais dont la fiche n'est pas modifiée par cet ADR » | Carrière et Travel Planner sont hors catalogue ; la mention datée de la fiche de Carrière est un fait passé |
| ADR-0042 §3, moratoire | « Aucun nouveau dépôt n'est créé avant B′ (**moratoire**). », pour le dépôt d'un produit que le propriétaire ouvre | la même phrase se lit « Aucun nouveau dépôt, hors celui d'un produit que le propriétaire ouvre, n'est créé avant B′. » ; « Il est levé domaine par domaine, par ADR (§7). » ; « Chaque clôture de jalon publie un rapport public daté de ses enseignements, référencé depuis `project-website`. » ; les jalons A′ à F′ et leurs critères (question A) |
| ADR-0042 §3, ordre | « Ordre de réalisation, par dépendances » comme ordre d'ouverture entre produits, dont « en parallèle de la fabrique », « en avance de leur domaine, parce que d'autres produits en dépendent » et « les autres produits suivent les produits nommés de leur domaine » | la description technique de la fabrique, de P01 et de P04 ; « Aucun agent réel n'est lancé par la fabrique avant que C0 soit vert, et tout agent qu'elle lance ensuite passe par le confinement » ; pour P40, « relecture de la spécification v1, puis vague de revue, puis spécification v2. Aucun code avant » ; « Plusieurs lignes produit avancent en même temps […] ce verrou est vérifié avant toute écriture. » |
| ADR-0042 §7 | « Le moratoire du §3 est levé domaine par domaine, par ADR. », pour le dépôt d'un produit ouvert | « Un domaine a **au plus un dépôt produit** », la réaffectation avant création, et le reste du §7 |
| ADR-0055 D1 | « Il sort du gel : » et l'extension du préambule « Autorise » à « la sortie du gel de `signalement` » | « Capture & Relay (`signalement`) est le dépôt porteur de **P15** », lu sous ADR-0067 ; « ses lots reprennent pour livrer la v1.0 décrite dans son dépôt » ; D2 |
| ADR-0055, conséquences | « L'ordre de réalisation d'ADR-0042 §3 ne change pas : la fabrique et B′ restent prioritaires. » | « `signalement` avance en parallèle, sur son propre dépôt, sans créer de dépôt. » |
| ADR-0063 D6 | les trois phrases comme ordre : « P02 » premier, « P15 suit », « Aucun autre produit ne sort du gel avant » | D1 à D5 et le test de parité de D5 ; le choix de P02 reste un fait daté, qui ne retient aucun autre produit |
| ADR-0064, « Amende » | « et de leur gel » | « le catalogue d'ADR-0042 reste la source de leur liste […], la carte en est la projection vérifiée » |
| ADR-0064 D2 | la ligne « dégel » de la `charte` comme condition pour sortir d'un gel | `valeur`, `pour qui`, `abandon`, `refus`, et le reste de D2 (question B) |
| ADR-0064 D8 | « La première brique `produit` qui doit atteindre `prototypee` est `PRD-02` […] ; P15 (`signalement`) est la seconde. » et « à cette preuve » | le compteur « produits prototypés » ne bouge que sur la preuve définie par D4, quel que soit le produit |
| D52 | « P02, P07, P33 et P39 sortent du gel » ; le mot « gelés » | le reste de D52 |
| D53 | le moratoire et l'ordre, dans la même mesure qu'ADR-0042 §3 | le reste de D53, lu comme le tableau lit §3 |
| D94 | « sort du gel posé par ADR-0042 §1 » ; « sans attendre B′ » ; « l'ordre d'ADR-0042 §3, le jalon B′ et le moratoire restent inchangés » | « il est le seul dépôt porteur de P15 » (lu sous ADR-0067) ; « `ai-work-supervision` relève de la fabrique et ne porte aucune application du catalogue » |

- **Critère :** la fusion est faite, et aucune décision d'ouverture ni aucune revue n'oppose à un produit un gel, un rang ou un jalon. Une ouverture se constate par une décision datée du propriétaire, et par rien d'autre.
- **Décideur :** le propriétaire.

### D2 — Le moratoire est retiré ; tout ajout a un appelant

La section « Moratorium » d'`AGENTS.md` est retirée en entier : la liste des dépôts gardés et retirés, les objets gelés et les actes admis, la règle du solde de lignes et son exception, sa condition de levée, sa revue et sa base de mesure. Aucune de ces phrases ne reste.

Une règle la remplace, dans ce dépôt : **tout ajout (outil, contrôle, workflow, brique, document en vigueur) a un appelant ou un lecteur nommé, sinon il n'entre pas.** Un appelant est ce qui l'exécute ou l'importe ; un lecteur est la personne, le rôle ou la procédure d'agent qui le lit pour agir. L'ajout et son propre test ne sont ni l'un ni l'autre.

Retirer la liste des dépôts ne rouvre aucun dépôt retiré : un archivage, une suppression ou une création restent des actes du propriétaire.

- **Critère :** la pull request qui ajoute nomme, pour chaque ajout, son appelant (chemin) ou son lecteur ; le relecteur l'ouvre et le constate. Un ajout sans l'un des deux, ou dont le nom cité n'existe pas, n'est pas fusionné. Et `grep -ci moratorium AGENTS.md` répond `0`.
- **Décideur :** le relecteur à rôle séparé constate ; le propriétaire, ou l'agent sous les bornes d'ADR-0068, ne fusionne pas sur un constat négatif.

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
- la page `distribution/vision/index.html` est régénérée par sa pull request à part (ADR-0074).

Les mots « gel », « gelé » ou « frozen » restent là où ils ne désignent pas l'état d'un produit : verrou de dépendances, objets immuables en code, preuves et attestations passées, seuils fixés avant une mesure, journaux et registres d'histoire.

## Alternatives rejetées

| Option | Motif |
| --- | --- |
| Garder le gel et le lever produit par produit | C'est l'état que le propriétaire tient pour une erreur. |
| Garder le moratoire avec ses exceptions écrites | Remplacé par le propriétaire par une règle unique sur l'utilité de l'ajout. |
| Un gate qui vérifie l'appelant | Un ajout que la décision ne demande pas ; le relecteur ouvre le chemin nommé. |

## Questions au propriétaire

Rien ici n'est décidé. Chaque question se tranche par une lettre ; une réponse libre reste possible.

**A. Reste-t-il un moratoire sur les dépôts qui ne portent pas un produit qu'on ouvre (code partagé, outil) ?**
- **(a) Non (recommandé) :** la phrase de §3 disparaît en entier ; la création reste un acte du propriétaire, et D2 exige un appelant dans ce dépôt-ci.
- (b) Oui, jusqu'à B′ : l'état décidé par le présent texte.

**B. Que devient le fait observable écrit sous « dégel » dans les chartes ?**
- **(a) Il reste, sous un nom de preuve (« fait de preuve ») (recommandé) :** le critère de résultat de P02 et P15 est conservé ; le schéma change de nom de champ.
- (b) Il est retiré : la charte tient en quatre lignes, et le résultat attendu ne se lit plus que dans la fiche de dépôt.

**C. Le verrouillage d'un dépôt avant sa première publication est-il un « gel » à retirer ?**
- **(a) Non (recommandé) :** c'est une protection de publication ; rien ne change.
- (b) Le garder sous le mot « verrouillé » : réécrire I-30 et ADR-0038 par un ADR à part.
- (c) Retirer le verrouillage lui-même : réécrire I-30 ; la preuve d'égalité avant exposition est affaiblie.

**D. Où s'écrit la carte des dépôts gardés, archivés et supprimés, que le bloc retiré portait en partie ?**
- **(a) Dans l'inventaire, à mesure que chaque acte est fait (recommandé) :** aucun second lieu.
- (b) Dans une entrée du registre des décisions dès maintenant.

**E. L'ouverture d'`issue-reporting` en premier, puis de la conversation avec agent sans file d'attente, s'inscrit-elle au registre ?**
- **(a) Oui, par une entrée propre à chaque ouverture (recommandé).**
- (b) Non : la réponse en chat suffit.

**F. La règle de D2 devient-elle un invariant ?**
- **(a) Non (recommandé) :** elle reste une règle de ce dépôt, dans `AGENTS.md`, comme le moratoire l'était ; le registre des invariants la tient alors pour hors doctrine.
- (b) Oui, pour ce dépôt : un invariant nouveau, dans la pull request qui le signe.
- (c) Oui, pour toute l'organisation : même chose, et chaque dépôt la reprend.

## Source

Décision du propriétaire en chat, le 2026-12-30, citée à la ligne « Arbitrage ». Lectures de l'agent, à renverser avant signature si elles sont fausses : « sans ordre imposé ni file d'attente » atteint les ordres d'ouverture d'ADR-0042 §3, d'ADR-0063 D6 et d'ADR-0064 D8, et le moratoire de §3 pour le seul dépôt d'un produit ouvert ; un ordre d'étapes à l'intérieur d'un produit n'en est pas un ; la règle de l'appelant vaut là où le moratoire valait, c'est-à-dire dans ce dépôt ; l'ajout et son propre test ne comptent pas comme appelant.

## Vérification

- `grep -ci moratorium AGENTS.md` répond `0`, et `grep -n "ADR-0077" AGENTS.md` répond la règle.
- `grep -n "^| D125 " docs/decisions/DECISION-REGISTER.md` répond une ligne qui cite ADR-0077.
- `grep -l "ADR-0077" docs/adr/0042-* docs/adr/0055-* docs/adr/0063-* docs/adr/0064-*` répond les quatre fichiers.
- `bun run check:adr-supersession` et `bun run check:doctrine` passent.
