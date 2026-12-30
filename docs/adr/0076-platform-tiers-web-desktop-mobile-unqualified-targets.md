<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->
# ADR-0076 — Paliers de plateformes : web, puis bureau sur trois systèmes, puis mobile ; les cibles Apple sont tenues par l'intégration continue hébergée

- **Statut :** proposé — troisième rédaction, du 2026-12-30, relue après deux premières revues indépendantes (« à reprendre », puis « acceptable avec réserves ») : verdict « fusionnable avec réserves », réserves levées par le commit qui porte cette ligne (constats repris dans le corps de la pull request 349). La fusion de la pull request qui porte cet ADR vaut signature du propriétaire (ADR-0043). Rien de ce texte n'est en vigueur avant cette fusion, et ce n'est pas l'agent qui fusionne.
- **Arbitrage :** Owner-arbitration: 2026-12-30 — réponse « D7 A » du propriétaire, en chat, dans une réponse groupée à huit questions à options (« D1 A · D2 A · D3 A · D4 A · D5 A · D6 A · D7 A · D8 A »). Question D7, « Les plateformes » : « Votre doctrine dit aujourd'hui : macOS et web d'abord, le reste candidat. » Option A, recommandée et retenue : « Écrire la règle : web, puis bureau sur trois systèmes, puis mobile ; les cibles Apple sont tenues par l'intégration continue hébergée. » Option B, écartée : « Rester au palier actuel. » Phrase antérieure du propriétaire, en réponse à une recommandation de retirer Safari du périmètre d'un produit faute de matériel (date non transmise à l'agent) : « Pourquoi vouloir retirer Safari et les autres outils ou matériel Apple ? L'objectif est de pouvoir distribuer des solutions sur tous systèmes : web, Mac, Linux, Android, iPhone, etc. » Ces textes ont été transmis à l'agent pour la troisième rédaction. Ce que ces deux phrases ne tranchent pas n'est pas décidé ici et attend, dans le corps de la pull request, une décision distincte du propriétaire.
- **Moratoire :** l'`AGENTS.md` de ce dépôt gèle tout nouvel ADR depuis le 2026-12-29, sauf décision écrite et datée du propriétaire dans la pull request. La décision ci-dessus est cette exception, pour ce seul ADR. Ce texte ne crée ni contrôle, ni workflow, ni champ de fiche, ni brique, ni dépôt, et n'en prescrit aucun à un autre dépôt.
- **Date de rédaction :** 2026-12-30
- **Numéro :** 0076 et non 0075 : le numéro 0075 a été porté par un brouillon fermé sans fusion (pull request 340), comme 0071 et 0072 avant lui.
- **Portée :** deux portées. **D1** (l'ordre des paliers) vaut pour tout produit du catalogue d'ADR-0042 §1, pour les paliers où il a une surface ; seul P40 en est exclu, parce que sa fonction n'existe aujourd'hui que par l'accessibilité de macOS et qu'ADR-0042 §9 et sa fiche règlent déjà ses plateformes. **D2, D3 et D4** (pas de retrait faute de matériel, cibles Apple tenues par l'intégration continue, cible non qualifiée) valent pour tout produit et toute cible, P40, extension de navigateur et exécutable sans interface compris. Inchangés : l'ordre des produits d'ADR-0042 §3 ; la pile d'ADR-0063 ; toute fiche du catalogue.
- **Connexes :** ADR-0042 §6, §8 et §9 ; ADR-0054 §3 ; ADR-0057 ; ADR-0063 D2 ; ADR-0064 D7 (encore proposé) ; ADR-0044 ; `docs/method/TAURI-SHELL.md` §6 (ce qui reste non vérifié sur la coquille).
- **Amende :**
  - ADR-0042 §6, troisième puce (`docs/adr/0042-product-vision-and-realization-method.md:156-160`) : « Le contenu des paliers est fixé par le §8 » se lit « est fixé par ADR-0076 ». « Promesse par palier […], faite après qualification par un parcours réel » et « Les autres plateformes ne sont pas promises » restent mot pour mot.
  - ADR-0042 §8, la définition du premier palier (`docs/adr/0042-product-vision-and-realization-method.md:205-216`) : pour tout produit hors P40, le premier palier n'est plus « une application macOS native et l'extension navigateur » mais le web ; l'application macOS est l'une des trois cibles du deuxième palier. Le mécanisme de l'extension (native messaging par stdio, aucun port ouvert, `localhost` écarté) reste mot pour mot ; son palier n'est pas décidé ici.
  - ADR-0042 §8, « Une interface web n'est pas promise au premier palier » et « Le contenu du deuxième palier sera fixé par un ADR ultérieur » (`docs/adr/0042-product-vision-and-realization-method.md:218-220`) : la première phrase est renversée, la seconde est remplie par cet ADR. Les deux phrases voisines restent : les produits serveur sont servis par leur API, à l'application comme à l'interface web ; la fabrique n'est pas concernée.
  - ADR-0042 §8, conséquence 1 (`docs/adr/0042-product-vision-and-realization-method.md:226-229`), scindée : « un compte Apple Developer, la signature et la notarisation du binaire » se lit pour les seules cibles Apple (écrite quand macOS était la seule application, la phrase ne nomme pas de système ; gardée telle quelle, elle exigerait ce compte pour distribuer un paquet Linux) ; « la déclaration de l'hôte de native messaging auprès de chaque navigateur » reste due sur tout système ; « L'usage réel par le propriétaire (jalon B′) n'en dépend pas » reste mot pour mot.
  - ADR-0042 §8, conséquence 2, « la qualification de chaque produit porte sur deux adaptateurs, l'application et l'extension » (`docs/adr/0042-product-vision-and-realization-method.md:230-231`) : la qualification se dit par cible (D4).
  - ADR-0042 §8, conséquence 3, « le point du mandat du 2026-09-15 "macOS natif dès le premier palier" est rétabli » (`docs/adr/0042-product-vision-and-realization-method.md:232-233`), et la même affirmation sur la ligne « Remplace » de son en-tête (`docs/adr/0042-product-vision-and-realization-method.md:9`) : ce rétablissement est renversé pour tout produit hors P40.
  - ADR-0054 §3, première phrase, « Le premier palier de plateformes de P02 est composé de trois surfaces » (`docs/adr/0054-amend-adr-0042-p02-v1-surfaces-stack-repository.md:45`) : le premier palier de P02 est sa surface web ; son application macOS passe au deuxième palier. Les trois surfaces restent celles de P02 et leurs preuves restent dues, chacune à son palier ; le palier de l'extension n'est pas décidé ici.
  - ADR-0054 §3, dernière phrase, « Les appareils mobiles, Windows et Linux ne font pas partie de ce palier ; ils sont candidats à un second palier » (`docs/adr/0054-amend-adr-0042-p02-v1-surfaces-stack-repository.md:57`) : Linux et Windows sont au deuxième palier avec macOS, les mobiles au troisième.
  - ADR-0057, ligne « N'autorise pas », « une plateforme hors du premier palier (mobiles, Windows, Linux restent au second palier d'ADR-0054 §3) » (`docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md:13`), et §4, troisième puce (`docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md:74`) : mêmes paliers que ci-dessus. La phrase « Tauri 2 les cible, ce qui n'est pas une promesse : la promesse se fait par palier, après qualification par un parcours réel » reste mot pour mot.
  - ADR-0057, ligne « Portée » et §1, « l'application macOS du premier palier » (`docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md:6` et `:36`) : se lit « du palier bureau ». ADR-0057 ne décide toujours que de la coquille macOS.
  - ADR-0057 §4, deuxième puce, « Qualification macOS » (`docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md:73`) : la liste des contrôles reste. Leur rythme est amendé : `codesign`, `spctl` et le ticket de notarisation, que le texte exige « pour chaque release candidate », ne sont dus que pour une release candidate destinée à un tiers, en accord avec ADR-0042 §8, conséquence 1 ; la construction, le lancement et `lsof -i -P` restent dus pour chaque release candidate (D3). Ces contrôles disent comment la cible macOS est tenue et ne valent pas le parcours réel d'ADR-0042 §6 (D4).
  - ADR-0064 D7 (`docs/adr/0064-brick-map-eleven-layers-derived-status.md:46`), et la phrase de son en-tête qui amende ADR-0042 §8 (`docs/adr/0064-brick-map-eleven-layers-derived-status.md:9`) : « macOS d'abord, Linux au second palier », son déclencheur et « aucun produit ne saute macOS » sont remplacés par D1. ADR-0064 est encore proposé : D7 n'a jamais été en vigueur.
- **Précise :** trois renvois se lisent désormais avec cet ADR, sans qu'aucune décision de ces textes change : ADR-0063, « Les plateformes au-delà de macOS : ADR-0064 porte le palier Linux et son déclencheur » (`docs/adr/0063-purist-stack-rust-everywhere-content-is-processed.md:109`) ; ADR-0044, ligne « Applique », « ADR-0042 §8 (premier palier : application macOS native […]) » (`docs/adr/0044-p04-native-textkit2-editor-uniffi-core.md:5`) ; ADR-0065, ligne « Portée », « ni le premier palier (ADR-0042 §8) » (`docs/adr/0065-amend-adr-0042-storytold-craft-cores-as-admitted-bricks.md:6`).
- **Ne modifie pas :** ADR-0042 §3 et §9 (P40 reste réglé par son §9, y compris « P40 garde le reste du §8 » tel qu'il se lisait) ; ADR-0044 et ADR-0057 §2 et §3 ; ADR-0057 §4, première puce (le plafond de mémoire reste celui de la coquille macOS ; le champ de fiche qui le porte ne décrit que cette coquille) ; ADR-0063 ; ADR-0064 D8 ; ADR-0066.
- **Invariants :** aucun invariant n'est réécrit, ajouté ni retiré, et la surface à touche humaine d'I-17 n'est pas étendue. Chaque invariant que ce texte utilise ou concerne :
  - **I-06**, appliqué : la lisière est « React 19 dans une coquille Tauri 2 ou une PWA », sans nommer de système. D1 ne choisit aucune autre technologie.
  - **I-07**, applicable sans changement : quand la cible web d'un produit est servie par un serveur, ce serveur a la cible d'exécution d'I-07. Cet ADR ne décide pas si un produit a un serveur.
  - **I-08**, appliqué : une qualification est une preuve datée de la fiche `project.v1.yaml`. D4 ne crée aucun autre lieu pour l'état d'une cible.
  - **I-09**, applicable sans changement : session, tenant et RLS s'imposent à tout produit dont la cible web a un serveur.
  - **I-10 et I-21**, bornent la cible web de D1 sans en exclure aucun produit : les données concernant une personne restent sur son appareil, et le local-first tient où la spécification l'exige. ADR-0042 §8 avait choisi l'application parce qu'elle « lit et écrit directement le dossier qui fait foi ». Une cible web qui porte de telles données les garde sur l'appareil ; si un produit ne le peut pas dans un navigateur, la question revient au propriétaire (« Ce qui n'est pas décidé ici »).
  - **I-12**, non applicable, cité pour le dire : il porte sur la forge canonique et sur les données (« exports git et artefacts empêchent toute dépendance de données irréversible »). Il ne dit rien d'exécuteurs. Tenir deux cibles par les exécuteurs macOS de la forge est une dépendance nouvelle à un tiers, qu'aucun invariant ne couvre ; la phrase du propriétaire la décide, et cet ADR la nomme.
  - **I-15**, appliqué : l'échelle de preuve reste portée par la fiche ; une cible n'est montrée comme prise en charge qu'une fois qualifiée (D4).
  - **I-17**, appliqué au seul titre que cet ADR est un acte de sa surface ; la surface n'est pas étendue. Ce texte ne dit ni par quel acte un palier s'ouvre pour un produit, ni qui inscrit une qualification : l'ouverture d'un palier n'est pas rangée ici parmi les activations d'I-17.
  - **I-24**, préparé et non appliqué : les choix que le propriétaire n'a pas tranchés ne sont pas décidés par cette fusion ; la pull request les liste avec leurs options, mais I-24 demande qu'ils lui soient posés par le mécanisme de question du harnais, par lots d'au plus quatre, ce qui reste à faire.
  - **I-27**, appliqué : D1 ne conditionne aucun palier à une matrice de parité, à la différence d'ADR-0064 D7.
  - **I-29**, appliqué : dire en public qu'une cible est prise en charge, ou qu'elle ne l'est pas encore, est une qualification publique ; elle porte à côté d'elle son mécanisme, sa source, sa date et sa limite. D3 n'y ajoute rien et n'en retire rien.
  - **I-37**, applicable sans changement : une cible web qui sert du HTML le sert avec les en-têtes de `web-platform`.
  - Dépendances que ce texte rend visibles et qu'aucun invariant ne couvre : les exécuteurs macOS de la forge ; la notarisation et le compte développeur du fabricant de macOS, dont dépend aussi une extension pour Safari ; les boutiques mobiles ; une identité de signature gardée en secret par la forge. Cet ADR décide la première, parce que la phrase du propriétaire la décide, et n'autorise aucune des trois autres.
- **N'autorise pas :** la création d'un dépôt, d'un contrôle, d'un workflow, d'une brique ou d'un champ de fiche ; l'ouverture d'un compte développeur, l'achat d'un certificat, le dépôt d'un secret de signature ; une soumission à une boutique ; la location d'une machine ; l'ouverture d'un palier pour un produit, l'activation d'un produit ou un changement de l'ordre d'ADR-0042 §3 ; l'annonce publique d'une cible ; la modification d'une fiche du catalogue. Chacun de ces actes garde sa propre décision du propriétaire.
- **Origine :** inspection — rapports de la revue du 2026-12-29 et du 2026-12-30 (hors dépôt), qui relevaient que la doctrine ne couvrait ni Windows, ni Linux, ni les mobiles autrement que comme « candidats ».

## Vérification empirique

- **Prémisse :** la forge propose des exécuteurs hébergés pour macOS, Windows et Linux ; l'image macOS porte le SDK et le simulateur iOS ; l'image Linux porte le SDK et le NDK Android.
- **Commande :** `gh api repos/actions/runner-images/contents/images --jq '[.[].name]|join(" ")'`, puis `gh api repos/actions/runner-images/contents/images/macos/macos-15-arm64-Readme.md -H "Accept: application/vnd.github.raw" | grep -c -E "Simulator - iOS|^\| iOS "`, puis `gh api repos/actions/runner-images/contents/images/ubuntu/Ubuntu2404-Readme.md -H "Accept: application/vnd.github.raw" | grep -c -E "Android SDK Platform-Tools|^\| NDK"`
- **Date de rejeu :** 2026-12-30
- **Sortie attendue :** `macos ubuntu-slim ubuntu windows` ; `21` ; `2`. Même fichier Linux, `grep -c -i emulator` : `0`. L'émulateur Android n'est pas dans l'image : un essai sur émulateur en intégration continue est inféré possible, non mesuré, et ce texte ne le compte pas.

- **Prémisse :** Tauri 2 construit pour Linux, macOS et Windows, et porte des commandes mobiles pour Android et iOS.
- **Commande :** `gh api 'repos/tauri-apps/tauri/contents/crates/tauri-bundler/src/bundle?ref=tauri-cli-v2.13.1' --jq '[.[]|select(.type=="dir")|.name]|join(" ")'`, puis `gh api 'repos/tauri-apps/tauri/contents/crates/tauri-cli/src/mobile?ref=tauri-cli-v2.13.1' --jq '[.[].name]|join(" ")'`, puis `gh api 'repos/tauri-apps/tauri/contents/crates/tauri-bundler/src/bundle/linux?ref=tauri-cli-v2.13.1' --jq '[.[].name]|join(" ")'`
- **Date de rejeu :** 2026-12-30
- **Sortie attendue :** `kmp linux macos windows` ; `android init.rs ios mod.rs` ; `appimage debian.rs freedesktop gst-plugin gst_plugin.rs mod.rs pacman.rs rpm.rs`. Aucun format Flatpak dans cette liste : le « paquet Flatpak » d'ADR-0064 D7 n'était pas un format que l'outil produit, et cet ADR ne fixe aucun format de paquet.

Non mesuré, donc inféré : qu'une coquille Tauri 2 se construise effectivement sur un exécuteur hébergé (aucun dépôt gardé n'en porte) ; qu'elle se lance dans le simulateur iOS (seule la présence du simulateur est mesurée) ; que `codesign` et `spctl` rendent sur un exécuteur hébergé ce qu'ils rendent sur un poste ; que les exécuteurs macOS soient sans frais pour un dépôt public ; que les contrôles de coquille d'ADR-0057 §2, écrits et mesurés pour macOS seul, tiennent sur un autre système. Chacun se mesure à la première ouverture d'un palier bureau, pas avant.

## Contexte

- **La doctrine avant cet ADR.** ADR-0042 §8 fait de l'application macOS et de l'extension navigateur le premier palier de tous les produits, et dit qu'« une interface web n'est pas promise au premier palier ». ADR-0054 §3 ajoute le web pour P02 seul et range « les appareils mobiles, Windows et Linux » parmi les candidats à un second palier ; ADR-0057 §4 le répète pour tous les produits. ADR-0064 D7, proposé et jamais accepté, nomme Linux second palier, ouvert quand le produit est `prototypee` sur macOS, un état que son propre texte dit inatteignable aujourd'hui (précision 6).
- **Le poste.** Le propriétaire déclare, le 2026-12-30, ne disposer que d'un poste sous Linux. Ce fait n'est pas mesurable depuis ce dépôt. Sa conséquence l'est : sous la règle en vigueur, aucun produit ne peut qualifier son premier palier, puisqu'il se qualifie « par un parcours réel » (ADR-0042 §6) sur un système que le propriétaire ne peut pas essayer.
- **La demande.** Le propriétaire, à qui il était recommandé de retirer Safari du périmètre d'un produit faute de matériel, a répondu : « Pourquoi vouloir retirer Safari et les autres outils ou matériel Apple ? L'objectif est de pouvoir distribuer des solutions sur tous systèmes : web, Mac, Linux, Android, iPhone, etc. » La question D7 lui a ensuite été posée, et il a retenu l'option A (ligne « Arbitrage »). La prémisse de cette question, « macOS et web d'abord », résume la doctrine plus qu'elle ne la cite : le web n'était promis au premier palier que pour P02.
- **Ce qui est écrit, et jamais exécuté.** ADR-0057 §4 fait construire et contrôler la coquille macOS sur un exécuteur hébergé. Aucune exécution n'existe : `docs/method/TAURI-SHELL.md:1069-1076` dit non vérifiées la signature, Gatekeeper et la notarisation sur une coquille Tauri, et qu'aucun job macOS n'existait. Tenir une cible Apple par l'intégration continue est une règle écrite sans preuve à son actif.
- **Les dépôts gardés.** Depuis le 2026-12-29, aucun dépôt gardé ne porte de coquille de bureau ni d'interface web de produit. Les deux produits gardés sont une extension de navigateur, qui a une cible Safari, et un exécutable en ligne de commande : D2 et D4 s'appliquent à eux dès la signature ; D3 vise la cible Safari de l'extension.

## Décision

### D1 — Trois paliers, dans cet ordre

1. **Web.** L'interface du produit dans un navigateur, sur la lisière d'I-06. Les cibles web sont les navigateurs ; Safari en est une, au même titre que les navigateurs sur Chromium et que Firefox.
2. **Bureau.** Trois systèmes : Linux, macOS, Windows.
3. **Mobile.** Android et iPhone.

Un produit suit cet ordre pour les paliers où il a une surface : un exécutable sans interface n'a pas de palier web. Un palier ne s'ouvre pas avant le précédent, et le mobile ne s'ouvre pas avant que le palier bureau compte ses trois systèmes. La promesse reste celle d'ADR-0042 §6 : par palier, après qualification par un parcours réel.

- **Critère :** sur la branche servie du dépôt porteur, aucune cible de bureau n'est construite si le produit a une surface web et que sa cible web ne l'est pas, et aucune cible mobile si les trois cibles de bureau ne le sont pas. Cela se lit dans les manifestes et les workflows de construction du dépôt.
- **Décideur :** le propriétaire. Cet ADR n'ouvre aucun palier et ne dit pas par quel acte un palier s'ouvre.

### D2 — Aucune cible n'est retirée faute de matériel

Aucune cible n'est retirée du périmètre d'un produit, ni n'en est écartée, au seul motif que le propriétaire n'a pas le matériel pour l'essayer. Elle reste dans le périmètre, elle est tenue (D3 pour les cibles Apple) et elle est dite non qualifiée (D4).

La règle vaut pour tout produit et pour toute cible : Safari, macOS, iPhone, Windows, Android, et toute autre. Elle ne dit rien d'un retrait pour un autre motif, qui reste permis.

- **Critère :** une pull request qui retire une cible du périmètre d'un produit (sa fiche, sa matrice de construction ou d'essai) cite un motif autre que l'absence de matériel.
- **Décideur :** le propriétaire, par la fusion de cette pull request dans le dépôt porteur, comme aujourd'hui.

### D3 — Les cibles Apple sont tenues par l'intégration continue hébergée

Les cibles Apple sont macOS, iPhone et Safari. « Tenue » veut dire : gardée dans le périmètre (D2), et, faute de machine, construite et testée sur un exécuteur macOS hébergé par la forge. L'obligation naît à l'ouverture du palier de la cible, pour toute cible Apple du périmètre d'un produit ; le tableau ci-dessous dit à quel rythme elle se remplit.

Ce qui est exigé, et quand :

| Exigence | Quand | Source |
| --- | --- | --- |
| La cible est construite et ses tests passent sur un exécuteur macOS hébergé | au moins pour chaque release candidate du produit | cet ADR |
| macOS : l'application est lancée, `lsof -i -P` ne montre aucun port en écoute | pour chaque release candidate | ADR-0057 §4 |
| macOS : `codesign --verify --strict`, `spctl --assess`, ticket de notarisation | pour chaque release candidate **destinée à un tiers**, donc seulement quand une identité de signature existe | ADR-0057 §4, amendé ici sur ce rythme |
| iPhone, Safari : aucune exigence de signature ni de distribution | — | non décidé ; aucun texte ne la porte |

« Pour chaque release candidate » est un plancher, choisi parce que le moratoire gèle les workflows et que le coût des exécuteurs n'est pas mesuré. Entre deux releases, une cible que personne ne peut essayer peut casser sans être vue ; un rythme plus serré est le choix du dépôt porteur.

Une cible Apple **non signée** est tenue dès que la première ligne est remplie. Elle ne se distribue à aucun tiers (ADR-0042 §8, conséquence 1). Créer une identité de signature est un acte du propriétaire que cet ADR n'autorise pas ; son absence ne bloque ni la tenue de la cible ni l'ouverture d'un palier.

Ce que cette tenue ne montre pas : les autorisations que le système demande à la personne (micro, capture d'écran, accessibilité, dossiers, notifications), le premier lancement d'un fichier téléchargé, le comportement sur une machine ou un téléphone réel (mémoire, son, veille, arrière-plan, appareil photo), le comportement d'un Safari réel, l'examen d'une boutique. La phrase du propriétaire ne dit pas comment Linux, Windows et Android sont tenus : cet ADR non plus.

- **Critère :** pour une release candidate, une exécution verte au commit de la release dont le job tourne sur un exécuteur macOS (`gh run view <id> --json jobs`, qui donne le système de chaque job), pour chaque cible Apple à laquelle D3 s'applique.
- **Décideur :** le propriétaire, pour l'identité de signature et pour rendre une exécution requise dans le dépôt porteur.

### D4 — Tenue n'est pas qualifiée : une cible sans parcours réel est « non qualifiée »

ADR-0042 §6 ne promet une plateforme qu'« après qualification par un parcours réel », et sa ligne « N'autorise pas » exclut « une promesse de plateforme non qualifiée ». Une exécution d'intégration continue n'est pas un parcours réel. Donc :

- une cible du périmètre d'un produit, tenue ou non par l'intégration continue, dont la fiche ne porte aucune preuve datée d'un parcours réel sur ce système ou ce navigateur, est **non qualifiée** ;
- une cible non qualifiée n'est pas annoncée comme prise en charge : c'est la règle d'ADR-0042 §6, appliquée cible par cible.

Tant que les actes de la ligne « N'autorise pas » ne sont pas pris, une application iPhone et une application macOS signée ne peuvent pas être obtenues comme un utilisateur les obtiendrait : ces cibles ne sont pas seulement non qualifiées, elles ne sont pas qualifiables.

- **Critère :** la fiche du dépôt porteur porte, ou ne porte pas, une preuve datée d'un parcours réel sur la cible (I-08). Toute mention publique de l'état d'une cible se relit contre I-29.
- **Décideur :** inchangé. Cet ADR ne dit ni qui fait le parcours, ni ce qu'est un matériel réel, ni où le parcours se consigne au-delà de la fiche.

## Conséquences

- Le prochain produit ouvert qui a une surface web commence par le web.
- La cible Safari de l'extension du produit gardé reste dans son périmètre, non qualifiée (D2, D4). Sa tenue par un exécuteur macOS suit D3 ; elle demande, dans le dépôt de ce produit, un travail que cet ADR ne fait pas.
- Au palier bureau, Linux est la seule cible que le propriétaire peut essayer lui-même aujourd'hui. macOS y sera tenue par l'intégration continue et non qualifiée.
- ADR-0057 §3, non modifié, exige pour P04 une série mesurée « sur la même machine de mesure », un Mac. Avec un seul poste Linux, P04 ne peut pas sortir de sa qualification ; cet ADR ne lève pas cette exigence.
- La ligne D90 du registre appelle « macOS réel » une coquille construite et lancée sur un exécuteur : sous D4, ce n'est pas un parcours réel. La ligne n'est pas réécrite ; elle se lit ainsi.
- Des textes hors de la surface de cette pull request ne s'accordent plus avec D1 : `ecosystem/briques/plateforme.v1.yaml` (en-tête et rôle de PLT-02), `ecosystem/briques/plateforme/PLT-02.md`, `PLT-03.md` (Flatpak) et `PLT-05.md` (passage au palier Linux selon ADR-0064 D7), `ecosystem/briques/produit/PRD-02.md` et la condition de dégel de P02 dans `ecosystem/briques/produit.v1.yaml`, `vision.md`, la page vision générée. Ils sont à corriger par ceux qui les tiennent.
- Deux fiches du catalogue parlent de plateformes. `ecosystem/produits/P02.v1.yaml` (« N'ouvre ni mobile, ni Windows, ni Linux au premier palier ») reste vraie. `ecosystem/produits/P40.v1.yaml` (« Pas de coquilles Windows et Linux avant que le produit macOS soit utilisable ») est hors de la portée de D1. Aucune fiche n'est modifiée.
- ADR-0042, ADR-0054, ADR-0057 et ADR-0064 portent « Amendé par : ADR-0076 » sur leur ligne de statut. Le registre porte D124.
- Retour arrière : porte à deux sens. `git revert` du commit de fusion rend la règle antérieure ; aucun artefact, aucun dépôt, aucun contrôle n'en dépend à ce jour.

## Ce qui n'est pas décidé ici

La phrase du propriétaire ne tranche pas ces points. Chacun est posé dans le corps de la pull request, sous « Propositions hors mandat, non retenues dans ce texte ».

- Combien de cibles d'un palier doivent être qualifiées avant d'ouvrir le suivant.
- Si les trois systèmes de bureau se construisent ensemble dès l'ouverture du palier.
- Qui peut faire le parcours réel d'une cible, et ce qu'est un matériel réel.
- Où l'état d'une cible se montre hors de la fiche, et avec quels mots.
- La forme forte de D2 : exiger une décision datée et motivée pour tout retrait d'une cible, quel qu'en soit le motif.
- Comment Linux, Windows et Android sont tenus.
- Le palier de l'extension navigateur d'un produit qui a aussi une application.
- Les plateformes de P40 au-delà d'ADR-0042 §9, et le cas d'un produit qui ne peut pas tenir I-21 dans un navigateur.
- Les contrôles de coquille et le plafond de mémoire hors de macOS.
- Le format de paquet de chaque système.

## Alternatives rejetées

| Option | Motif |
| --- | --- |
| Rester à « macOS et web d'abord, le reste candidat » | Écartée par le propriétaire le 2026-12-30. Le premier palier ne se qualifie pas sans la machine. |
| Dire une cible prise en charge dès que l'intégration continue est verte | ADR-0042 §6 exige un parcours réel ; D3 liste ce qu'un exécuteur ne voit pas. |
| Retirer du périmètre une cible que le propriétaire ne peut pas essayer | Écartée par le propriétaire dans sa phrase sur Safari : l'objectif est de distribuer sur tous systèmes. |
| Écrire dans cet ADR les règles de passage, le lieu de l'état et les mots admis | Première rédaction, refusée en revue : ces règles dépassent la phrase du propriétaire et le moratoire. Elles lui sont posées à part. |

## Source

Décision du propriétaire du 2026-12-30, en chat ; la question, ses deux options et la phrase antérieure sur Safari sont citées à la ligne « Arbitrage ». Six lectures de ces textes restent des lectures de l'agent, que la signature retient ou renverse :

1. « puis mobile » se lit « après que le palier bureau compte ses trois systèmes », construits et non qualifiés (D1) ;
2. « puis » se lit comme une interdiction de construire la cible d'un palier avant le précédent, pas seulement de la promettre (D1) ;
3. « trois systèmes » se lit Linux, macOS et Windows ; ni la question ni la phrase sur Safari ne nomment Windows (D1) ;
4. « cibles Apple » se lit macOS, iPhone et Safari (D3) ;
5. « tenues » se lit « gardées dans le périmètre, et construites et testées au moins pour chaque release candidate » (D2, D3) ;
6. P40 est le seul produit exclu de D1.

Les trois rédactions ont été relues par une session distincte de leur auteur. La correction qui lève les réserves de la troisième n'a pas été relue.

## Vérification

- `git grep -n "ADR-0076" docs/adr/0042-product-vision-and-realization-method.md docs/adr/0054-amend-adr-0042-p02-v1-surfaces-stack-repository.md docs/adr/0057-amend-adr-0042-0044-tauri-2-macos-shell-all-products.md docs/adr/0064-brick-map-eleven-layers-derived-status.md` répond sur la ligne de statut de chacun des quatre.
- `grep -n "^| D124 " docs/decisions/DECISION-REGISTER.md` répond une ligne qui cite ADR-0076.
- `git diff --stat origin/migrate/recover-code -- docs/decisions/INVARIANTS.md` ne répond rien : le registre des invariants n'est pas touché. Cela ne prouve pas qu'aucun invariant n'est concerné ; la ligne « Invariants » de l'en-tête dit lesquels le sont, et comment.
- `bun run check:doctrine`, `bun run check:adr-supersession`, `bun run check:pinned-citations`, `bun run check:relative-links` et `bun run check:context-hygiene` passent.
- Ne peut pas encore tourner depuis ce dépôt : les critères de D1 à D4, qui se lisent dans le dépôt porteur d'un produit.
