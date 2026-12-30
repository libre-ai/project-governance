<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# ADR-0076 — Paliers de plateformes : web, puis bureau sur trois systèmes, puis mobile ; une cible construite sans essai sur matériel est « non qualifiée »

- **Statut :** proposé — la fusion de la pull request qui porte cet ADR vaut signature du propriétaire (ADR-0043). Rien de ce texte n'est en vigueur avant cette fusion, et ce n'est pas l'agent qui fusionne.
- **Arbitrage :** Owner-arbitration: 2026-12-30 — décision du propriétaire, en chat, sur huit décisions instruites par la revue du 2026-12-29 : « D1 A · D2 A · D3 A · D4 A · D5 A · D6 A · D7 A · D8 A ». La septième est celle de cet ADR, dans la formulation transmise à l'agent : « la règle de plateformes s'écrit : web, puis bureau sur trois systèmes, puis mobile ; les cibles Apple sont tenues par l'intégration continue hébergée ». Tout ce qui dépasse cette phrase est une proposition de l'agent, listée à la section « Source ».
- **Moratoire :** l'`AGENTS.md` de ce dépôt gèle tout nouvel ADR depuis le 2026-12-29, « sauf décision écrite et datée du propriétaire dans la pull request ». La décision ci-dessus est cette exception, pour ce seul ADR.
- **Date de rédaction :** 2026-12-30
- **Numéro :** 0076 et non 0075 : le numéro 0075 a été porté par un brouillon fermé sans fusion (pull request 340), comme 0071 et 0072 avant lui ; il n'est pas réemployé. Choix de l'agent, réversible par renommage.
- **Portée :** l'ordre dans lequel un produit du catalogue d'ADR-0042 §1 ouvre ses cibles de distribution (web, Linux, macOS, Windows, Android, iPhone), ce qui fait passer d'un palier au suivant, ce que l'intégration continue hébergée prouve d'une cible, et les mots admis pour dire l'état d'une cible. Ne touche ni l'ordre des produits d'ADR-0042 §3, ni la pile d'ADR-0063, ni les contrôles de la coquille d'ADR-0057 §2, ni aucune fiche du catalogue.
- **Connexes :** ADR-0042 §6, §8 et §9 (paliers, premier palier, exemption de P40) ; ADR-0054 §3 (surfaces de P02) ; ADR-0057 (coquille Tauri 2) ; ADR-0063 D2 (TypeScript à la lisière seulement) ; ADR-0064 D7 (palier Linux, encore proposé) ; ADR-0044 (éditeur de P04, non touché).
- **Amende :**
  - ADR-0042 §6, troisième puce (`docs/adr/0042-product-vision-and-realization-method.md:156-160`) : « Le contenu des paliers est fixé par le §8 » se lit « est fixé par ADR-0076 » ; « Les autres plateformes ne sont pas promises » se lit avec D5 : une cible non qualifiée n'est pas promise. « Promesse par palier […], faite après qualification par un parcours réel » reste mot pour mot.
  - ADR-0042 §8, la définition du premier palier (`docs/adr/0042-product-vision-and-realization-method.md:205-216`) : le premier palier n'est plus « une application macOS native et l'extension navigateur » mais le web ; l'application macOS devient l'une des trois cibles du deuxième palier. Le mécanisme de l'extension (native messaging par stdio, aucun port ouvert, `localhost` écarté) reste mot pour mot.
  - ADR-0042 §8, « Une interface web n'est pas promise au premier palier » et « Le contenu du deuxième palier sera fixé par un ADR ultérieur » (`docs/adr/0042-product-vision-and-realization-method.md:218-220`) : la première phrase est renversée, la seconde est remplie par cet ADR.
  - ADR-0042 §8, conséquence 2, « la qualification de chaque produit porte sur deux adaptateurs, l'application et l'extension » (`docs/adr/0042-product-vision-and-realization-method.md:230-231`) : la qualification se dit par cible (D4, D5). La conséquence 1 (compte développeur, signature et notarisation avant toute distribution d'une application macOS à un tiers) reste mot pour mot.
  - ADR-0054 §3, dernière phrase, « Les appareils mobiles, Windows et Linux ne font pas partie de ce palier ; ils sont candidats à un second palier » (`docs/adr/0054-amend-adr-0042-p02-v1-surfaces-stack-repository.md:57`) : pour P02, Linux et Windows sont au deuxième palier avec macOS, les mobiles au troisième. Les trois surfaces de P02 et leurs preuves restent.
  - ADR-0057, ligne « N'autorise pas », « une plateforme hors du premier palier (mobiles, Windows, Linux restent au second palier d'ADR-0054 §3) » (`docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md:13`), et §4, troisième puce (`docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md:74`) : mêmes paliers que ci-dessus. La phrase « Tauri 2 les cible, ce qui n'est pas une promesse : la promesse se fait par palier, après qualification par un parcours réel » reste mot pour mot.
  - ADR-0057 §4, deuxième puce, « Qualification macOS » (`docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md:73`) : les contrôles qu'elle liste restent dus ; ils forment la vérification en intégration continue de la cible macOS (D3) et ne suffisent plus à la dire qualifiée (D4).
  - ADR-0064 D7 (`docs/adr/0064-brick-map-eleven-layers-derived-status.md:46`), et la phrase de son en-tête qui amende ADR-0042 §8 (`docs/adr/0064-brick-map-eleven-layers-derived-status.md:9`) : « macOS d'abord, Linux au second palier », son déclencheur et « aucun produit ne saute macOS » sont remplacés par D1 et D2. ADR-0064 est encore proposé : D7 n'a jamais été en vigueur.
- **Étend :** ADR-0057 §1 et §2 : la coquille Tauri 2 et ses contrôles (aucune URL distante, capacités énumérées, aucun port, un vecteur rouge par contrôle) valent pour la coquille de chaque système du deuxième et du troisième palier. I-06 le porte déjà : la lisière est « React 19 dans une coquille Tauri 2 ou une PWA », sans nommer de système.
- **Précise :** ADR-0063, « Ce qui n'est pas décidé ici », « Les plateformes au-delà de macOS : ADR-0064 porte le palier Linux et son déclencheur » (`docs/adr/0063-purist-stack-rust-everywhere-content-is-processed.md:109`) : le renvoi se lit vers cet ADR. Aucune décision d'ADR-0063 ne change.
- **Ne modifie pas :** ADR-0042 §3 (ordre des produits) et §9 (P40 reste un outil macOS sans extension : c'est une exemption nommée, au sens de D1) ; ADR-0044 et ADR-0057 §3 (seuils de P04) ; ADR-0057 §4, première puce (plafond de mémoire) ; ADR-0064 D8 ; ADR-0066.
- **Invariants :** aucun invariant n'est modifié, ajouté ni retiré. S'appliquent et bornent ce texte :
  - I-06 (une seule lisière, Tauri 2 ou PWA : D1 ne choisit aucune autre technologie) ;
  - I-08 (discipline de preuve : D3 et D4 disent quelle preuve vaut pour quoi) ;
  - I-15 (vitrine dès, et seulement dès, quelque chose de vérifiable : D5 en est l'application aux plateformes) ;
  - I-17 (un changement d'état « qualifiée » et une exemption sont des actes du propriétaire) ;
  - I-22 (le compte rendu d'un essai fait par un tiers ne porte ni nom ni identifiant de ce tiers : D4) ;
  - I-27 (D2 ne conditionne aucun passage de palier à une matrice de parité : le gate de parité garde son seul calendrier, celui d'I-27) ;
  - I-12 (la forge héberge le code et ses exécuteurs ; D3 ne lui confie aucune donnée d'utilisateur).
  - Trois dépendances que ce texte rend visibles et qu'aucun invariant ne couvre : la notarisation passe par le fabricant de macOS, la distribution mobile par deux boutiques, et une identité de signature déposée en secret d'intégration continue est gardée par la forge. I-07 ne les vise pas (il porte sur la cible d'exécution des serveurs), I-12 non plus (il porte sur les données). Cet ADR les nomme et n'en autorise aucune (« N'autorise pas »).
- **N'autorise pas :** la création d'un dépôt, d'un contrôle, d'un workflow de ce dépôt, d'une brique ou d'un champ de fiche (moratoire) ; l'ouverture d'un compte développeur, l'achat d'un certificat, le dépôt d'un secret de signature ; une soumission à une boutique ; la location d'une machine ou d'une ferme d'appareils ; l'activation d'un produit ou un changement de l'ordre d'ADR-0042 §3 ; l'annonce publique d'une cible ; le retrait d'une cible ; la modification d'une fiche du catalogue. Chacun de ces actes garde sa propre décision du propriétaire.
- **Origine :** inspection — rapports de la revue du 2026-12-29 et du 2026-12-30 (hors dépôt), qui relevaient que la doctrine ne couvrait ni Windows, ni Linux, ni les mobiles autrement que comme « candidats ».

## Vérification empirique

- **Prémisse :** la forge propose des exécuteurs hébergés pour macOS, Windows et Linux ; l'image macOS porte le SDK et le simulateur iOS ; l'image Linux porte le SDK et le NDK Android.
- **Commande :** `gh api repos/actions/runner-images/contents/images --jq '[.[].name]|join(" ")'`, puis `gh api repos/actions/runner-images/contents/images/macos/macos-15-arm64-Readme.md -H "Accept: application/vnd.github.raw" | grep -c -E "Simulator - iOS|^\| iOS "`, puis `gh api repos/actions/runner-images/contents/images/ubuntu/Ubuntu2404-Readme.md -H "Accept: application/vnd.github.raw" | grep -c -E "Android SDK Platform-Tools|^\| NDK"`
- **Date de rejeu :** 2026-12-30
- **Sortie attendue :** `macos ubuntu-slim ubuntu windows` ; `21` ; `2`. Même fichier Linux, `grep -c -i emulator` : `0`. L'émulateur Android n'est pas dans l'image : un essai sur émulateur en intégration continue est inféré possible, non mesuré, et D3 ne le compte pas.

- **Prémisse :** Tauri 2 construit pour Linux, macOS et Windows, et porte des commandes mobiles pour Android et iOS.
- **Commande :** `gh api 'repos/tauri-apps/tauri/contents/crates/tauri-bundler/src/bundle?ref=tauri-cli-v2.13.1' --jq '[.[]|select(.type=="dir")|.name]|join(" ")'`, puis `gh api 'repos/tauri-apps/tauri/contents/crates/tauri-cli/src/mobile?ref=tauri-cli-v2.13.1' --jq '[.[].name]|join(" ")'`, puis `gh api 'repos/tauri-apps/tauri/contents/crates/tauri-bundler/src/bundle/linux?ref=tauri-cli-v2.13.1' --jq '[.[].name]|join(" ")'`
- **Date de rejeu :** 2026-12-30
- **Sortie attendue :** `kmp linux macos windows` ; `android init.rs ios mod.rs` ; `appimage debian.rs freedesktop gst-plugin gst_plugin.rs mod.rs pacman.rs rpm.rs`. Aucun format Flatpak dans cette liste : le « paquet Flatpak » d'ADR-0064 D7 n'était pas un format que l'outil produit, et cet ADR ne fixe aucun format de paquet.

Non mesuré, donc inféré : qu'une coquille Tauri 2 vide se construise effectivement sur les trois exécuteurs (aucun dépôt gardé n'en porte) ; que les exécuteurs macOS et Windows soient sans frais pour un dépôt public. Les deux se mesurent à la première ouverture d'un palier bureau, pas avant.

## Contexte

- **La doctrine avant cet ADR.** ADR-0042 §8 fait de l'application macOS et de l'extension navigateur le premier palier de tous les produits, et dit qu'« une interface web n'est pas promise au premier palier ». ADR-0054 §3 ajoute le web pour P02 seul et range « les appareils mobiles, Windows et Linux » parmi les candidats à un second palier ; ADR-0057 §4 le répète pour tous les produits. ADR-0064 D7, proposé et jamais accepté, nomme Linux second palier, ouvert quand le produit est `prototypee` sur macOS, un état que son propre texte dit inatteignable aujourd'hui (précision 6).
- **Le poste.** Le propriétaire déclare, le 2026-12-30, ne disposer que d'un poste sous Linux. Ce fait n'est pas mesurable depuis ce dépôt. Sa conséquence l'est : sous la règle en vigueur, aucun produit ne peut franchir son premier palier, puisque ce palier se qualifie « par un parcours réel » (ADR-0042 §6) sur un système que personne ne peut essayer.
- **La demande.** Le propriétaire veut distribuer ses produits sur le web, macOS, Linux, Windows, Android et iPhone.
- **Ce qui existe déjà.** ADR-0057 §4 fait construire et contrôler la coquille macOS sur un exécuteur hébergé (`lsof`, `codesign`, `spctl`, ticket de notarisation) : tenir une cible Apple sans posséder la machine est déjà la pratique écrite. Ce qui manque est de dire ce que cette pratique prouve, et ce qu'elle ne prouve pas.
- **Les dépôts gardés.** Depuis le 2026-12-29, aucun dépôt gardé ne porte de coquille de bureau. La règle s'applique au prochain produit ouvert et aux deux produits gardés pour ce qui les concerne (une extension de navigateur, un exécutable en ligne de commande).

## Décision

Chaque décision porte son critère vérifiable et son décideur. Le mot « fiche » désigne la fiche `project.v1.yaml` du dépôt porteur, dans ses champs existants (`phases`, `promotion_criteria`) : aucun champ n'est créé.

### D1 — Trois paliers, dans cet ordre, six cibles

1. **Web.** Une cible : l'interface du produit servie comme application web adaptative et installable (PWA), sur la pile d'I-06 et d'ADR-0063.
2. **Bureau.** Trois cibles ouvertes ensemble : Linux, macOS, Windows. La même interface dans une coquille Tauri 2, cœur Rust lié dans le processus (ADR-0057).
3. **Mobile.** Deux cibles ouvertes ensemble : Android et iPhone. La PWA installée d'abord ; une coquille Tauri 2 mobile quand une fonction du produit l'exige.

Un produit n'écrit qu'une interface et qu'un cœur. Aucun produit ne saute un palier. Un palier s'ouvre en entier : au premier commit du palier bureau, les trois systèmes sont construits ; aucun n'attend la qualification d'un autre.

Deux cas hors de l'ordre, et eux seuls :

- **Exemption nommée.** Un produit dont la fonction n'existe pas dans un navigateur, ou n'existe que sur un système, reçoit une exemption par décision du propriétaire inscrite au registre des décisions. P40 en a une (ADR-0042 §9).
- **Produit sans interface** (exécutable en ligne de commande, bibliothèque, skill). Il n'a pas de palier web ; ses cibles sont les systèmes pour lesquels un binaire est construit, et D3 à D5 s'y appliquent.

L'extension navigateur d'ADR-0042 §8 garde son rôle et son mécanisme. Son hôte de native messaging est livré avec l'application de bureau : elle n'est donc exigible qu'à partir du deuxième palier. Lecture de l'agent, que le propriétaire retient ou renverse en signant.

- **Critère :** la fiche nomme, dans `phases`, le palier ouvert ; aucune release du dépôt ne porte l'artefact d'une cible d'un palier que la fiche n'a pas ouvert (`gh release view <tag> --json assets`).
- **Décideur :** le propriétaire, produit par produit.

### D2 — Ce qui fait passer au palier suivant

Un produit ouvre le palier suivant quand les trois conditions sont vraies :

1. **une cible au moins du palier courant est qualifiée** au sens de D4 ;
2. **toutes les cibles du palier courant sont vérifiées en intégration continue** au sens de D3, au vert sur le commit de la dernière release ;
3. **le propriétaire le décide**, par une ligne datée de la fiche qui ouvre la phase.

La qualification de toutes les cibles d'un palier n'est pas exigée : sinon un système que personne n'a sous la main bloquerait le suivant. Une cible non qualifiée du palier courant le reste, visiblement (D5), pendant que le palier suivant s'ouvre. Aucune condition ne porte sur la matrice de parité (I-27).

- **Critère :** la ligne « qualifiée » du tableau de D5 avec sa date et sa version ; l'adresse de l'exécution verte sur le commit de la release ; le diff de la fiche.
- **Décideur :** le propriétaire.

### D3 — Ce que l'intégration continue hébergée vérifie d'une cible

« Hébergée » désigne les exécuteurs fournis par la forge (I-12). Les deux cibles Apple se construisent sur un exécuteur macOS : c'est ce que « tenues par l'intégration continue hébergée » veut dire. Une cible est dite **vérifiée en intégration continue** quand, sur chaque pull request du dépôt porteur, les lignes de sa colonne du milieu passent.

| Cible | Vérifié sans posséder la machine | Non vérifié ainsi |
| --- | --- | --- |
| Web | Construction ; tests du cœur ; parcours sous Playwright sur chromium, firefox et webkit à trois largeurs (ADR-0054 §3, généralisé) ; en-têtes servis (I-37) | Un Safari réel (le webkit de Playwright n'en est pas un) ; l'installation de la PWA sur un téléphone ; un navigateur mobile réel |
| Linux | Construction sur l'exécuteur Linux ; tests ; lancement sans écran ; `lsof -i -P` sans port en écoute ; empreinte et signature du paquet | Une autre distribution que celle de l'exécuteur ; la session graphique réelle ; les autorisations demandées par le bureau ; l'examen d'un dépôt d'applications |
| macOS | Construction sur l'exécuteur macOS ; tests ; les contrôles d'ADR-0057 §4 (`lsof -i -P`, `codesign --verify --strict`, `spctl --assess`, ticket de notarisation) | Les autorisations système (micro, capture d'écran, accessibilité, dossiers) ; le premier lancement d'un fichier téléchargé ; mémoire, son et veille sur une machine réelle ; l'examen de la boutique |
| Windows | Construction sur l'exécuteur Windows ; tests ; `signtool verify /pa` sur l'installeur | Le filtre de réputation au premier lancement ; l'antivirus et l'élévation de droits d'un poste réel ; un poste sans moteur de vue web installé ; l'examen de la boutique |
| Android | Construction sur l'exécuteur Linux (SDK et NDK présents) ; tests du cœur ; `apksigner verify` | Tout appareil réel : capteurs, restrictions d'arrière-plan du constructeur, version de la vue web ; l'examen de la boutique. L'essai sur émulateur n'est pas compté (non mesuré) |
| iPhone | Construction sur l'exécuteur macOS ; tests du cœur ; lancement dans le simulateur | Tout appareil réel : appareil photo, micro, limites d'arrière-plan, notifications ; l'installation de la PWA ; la distribution d'essai et l'examen de la boutique |

Les lignes de signature ne valent que s'il existe une identité de signature, que seul le propriétaire peut créer et déposer. Sans elle, la cible est construite et non signée, la ligne le dit, et l'application macOS ne se distribue à aucun tiers (ADR-0042 §8, conséquence 1, inchangée).

- **Critère :** le workflow du dépôt porteur exécute ces lignes pour chaque cible des paliers ouverts ; une exécution rouge sur une cible est un rouge de la pull request.
- **Décideur :** l'agent écrit le workflow dans le dépôt du produit ; le rendre requis est un acte du propriétaire sur ce dépôt.

### D4 — Ce qui qualifie une cible : un essai sur matériel réel

Une cible est **qualifiée** quand une personne a fait le parcours principal du produit, celui que nomme sa fiche, sur un appareil physique de ce système, à partir de l'artefact publié et installé comme un utilisateur l'obtiendrait. Un simulateur, un émulateur, une machine virtuelle et un exécuteur d'intégration continue ne sont pas du matériel réel.

La personne est le propriétaire, ou un tiers qui possède l'appareil. Le compte rendu porte : la date, la version et l'empreinte de l'artefact, le système et sa version, la famille d'appareil, le résultat du parcours, et ce qui n'a pas été essayé parmi la colonne de droite de D3. Il ne porte ni nom ni identifiant du tiers (I-22). Pour le web, le compte rendu nomme le navigateur réel et son système.

- **Critère :** le compte rendu est un fichier daté du dépôt porteur, cité par la ligne du tableau de D5.
- **Décideur :** le propriétaire inscrit « qualifiée », ou fusionne la pull request qui l'inscrit. Un agent n'écrit jamais « qualifiée » à partir d'une exécution d'intégration continue.

### D5 — Règle d'honnêteté : trois états, et les mots qui vont avec

Une cible d'un produit est dans un état, et un seul :

| État | Sens | Ce qui peut en être dit en public |
| --- | --- | --- |
| non construite | aucun artefact | rien |
| **non qualifiée** | construite, et au mieux vérifiée en intégration continue (D3) ; jamais essayée sur matériel réel (D4) | l'artefact peut être publié, les mots « non qualifiée » à côté de chaque lien et dans les notes de version |
| qualifiée | D4 remplie, pour la version que dit le compte rendu | « prise en charge », avec la version et la date de l'essai |

- **Jamais annoncée.** Les mots « prise en charge », « compatible », « disponible pour », le logo d'un système et le badge d'une boutique ne s'emploient que pour une cible qualifiée, sur toute surface publique : README, notes de version, site, fiche de boutique.
- **Jamais retirée.** Une cible non qualifiée reste dans la matrice de construction et dans le tableau. Son retrait est une décision datée et motivée du propriétaire. Une construction rouge se répare ou se déclare en panne avec sa date ; elle ne disparaît pas.
- **Où cela s'écrit.** Le README du dépôt porteur porte un tableau « Plateformes », une ligne par cible des paliers ouverts : état, version, date, et le lien vers l'exécution d'intégration continue ou vers le compte rendu de D4. Une ligne « qualifiée » ne dit rien d'une autre version que la sienne.
- **Critère :** chaque artefact d'une release (`gh release view <tag> --json assets`) a sa ligne dans le tableau ; `git grep -n -i -E "prise en charge|compatible|disponible pour"` dans le dépôt porteur ne répond que sur des cibles dont la ligne dit « qualifiée ».
- **Décideur :** le propriétaire. Ce critère est une règle de revue : le moratoire interdit d'en faire un contrôle, et aucun instrument ne le tient aujourd'hui.

## Conséquences

- Le prochain produit ouvert commence par le web. Sa première qualification possible est un navigateur réel sur le poste Linux du propriétaire.
- Au palier bureau, Linux est la seule cible que le propriétaire peut qualifier lui-même aujourd'hui. macOS et Windows y seront construites, vérifiées, déclarées « non qualifiées », et le resteront jusqu'à l'essai d'une personne qui possède la machine.
- Les cibles Apple et Windows ne se distribuent signées qu'après des actes que cet ADR n'autorise pas (comptes, certificats, secrets). D'ici là : construites, non signées, non qualifiées.
- Les projets d'ADR de produit écrits hors dépôt sous l'ancienne règle (« exemption nommée à ADR-0042 §8 » pour commencer par Linux) perdent cet objet : commencer par le web puis par Linux ne demande plus d'exemption.
- Des textes hors de la surface de cette pull request disent encore « macOS d'abord » (carte des briques, documents racine). Ils sont à corriger par ceux qui les tiennent ; jusque-là, cet ADR prévaut une fois signé.
- La ligne D90 du registre appelle « macOS réel » une coquille construite et lancée sur un exécuteur : sous D4, c'est une vérification en intégration continue, pas un essai sur matériel réel. La ligne n'est pas réécrite ; elle se lit ainsi.
- ADR-0042, ADR-0054, ADR-0057 et ADR-0064 portent « Amendé par : ADR-0076 » sur leur ligne de statut. Le registre porte D124.
- Retour arrière : porte à deux sens. `git revert` du commit de fusion rend la règle antérieure ; aucun artefact, aucun dépôt, aucun contrôle n'en dépend à ce jour.

## Ce qui n'est pas décidé ici

- Le format de paquet de chaque système et le canal de mise à jour.
- Le recours à une machine louée ou à une ferme d'appareils pour remplir D4 : un appareil physique loué, piloté par une personne, satisferait la définition ; y recourir est une décision du propriétaire, service par service (ADR-0070, encore proposé, en donnerait le cadre).
- La durée de validité d'une qualification au fil des versions du produit et du système.
- Le palier de chaque produit du catalogue, et l'ordre des produits.

## Alternatives rejetées

| Option | Motif |
| --- | --- |
| Rester à « macOS et web d'abord, le reste candidat » | Écartée par le propriétaire le 2026-12-30. Le premier palier ne se qualifie pas sans la machine. |
| Linux seul au palier bureau, macOS et Windows plus tard | Contredit « bureau sur trois systèmes ». Trois constructions dès le premier jour coûtent moins qu'un portage tardif, et l'état « non qualifiée » dit la vérité sur les deux autres. |
| Dire « prise en charge » dès que l'intégration continue est verte | La colonne de droite de D3 liste ce qu'un exécuteur ne voit pas ; ADR-0042 §6 exige déjà un parcours réel. |
| Ne construire une cible que le jour où on peut l'essayer | Une cible jamais construite casse sans que personne le voie, et aucun tiers ne peut l'essayer à la place du propriétaire. |
| Exiger toutes les cibles qualifiées avant le palier suivant | Bloque le mobile sur deux machines que le propriétaire n'a pas. |

## Source

Décision du propriétaire du 2026-12-30, en chat, citée à la ligne « Arbitrage ». L'agent n'a pas eu le texte de la question posée, seulement la formulation de la décision transmise par le cadre d'exécution de la séance, hors dépôt. Dépassent cette formulation, et sont des propositions de l'agent que la signature retient ou renverse :

1. les trois conditions de passage de D2, dont le fait qu'une seule cible qualifiée suffit ;
2. la définition du matériel réel de D4, et l'admission d'un essai fait par un tiers ;
3. le vocabulaire à trois états de D5 et le lieu où il s'écrit ;
4. le rattachement de l'extension navigateur au deuxième palier (D1) ;
5. le traitement des produits sans interface (D1) ;
6. le numéro 0076.

Cet ADR n'a pas été relu par une session distincte de celle qui l'a écrit.

## Vérification

- `git grep -n "ADR-0076" docs/adr/0042-product-vision-and-realization-method.md docs/adr/0054-amend-adr-0042-p02-v1-surfaces-stack-repository.md docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md docs/adr/0064-brick-map-eleven-layers-derived-status.md` répond sur la ligne de statut de chacun des quatre.
- `grep -n "^| D124 " docs/decisions/DECISION-REGISTER.md` répond une ligne qui cite ADR-0076.
- `git diff --stat origin/migrate/recover-code -- docs/decisions/INVARIANTS.md` ne répond rien : aucun invariant n'est touché.
- `bun run check:doctrine`, `bun run check:adr-supersession`, `bun run check:pinned-citations`, `bun run check:relative-links` et `bun run check:context-hygiene` passent.
- Ne peut pas encore tourner : les critères de D1 à D5, qui se lisent dans le dépôt d'un produit ayant ouvert un palier. Aucun dépôt gardé n'en est là.
