# Règles

## Ajout

- Tout ajout a un appelant.

## Chemins

- Tout chemin de fichier écrit dans un dépôt est relatif : ni dossier personnel (`/home`, `/Users`, celui de `root`), ni `/tmp`, ni `~`.
- Un lien vers un fichier du même dépôt est relatif.
- Une URL absolue reste permise dans trois cas : un autre dépôt ; une page GitHub qui n'est pas un fichier (tickets, signalement privé, versions) ; un texte lu hors du dépôt (fiche de magasin, manifeste, métadonnées de paquet, notes de version, profil d'organisation).

## Plateformes

- Ordre : web, puis bureau sur trois systèmes, puis mobile.
- Aucune cible n'est retirée faute de matériel.
- Une cible non essayée sur matériel réel est dite « non qualifiée ».
- Les cibles Apple sont construites et testées sur des exécuteurs hébergés.

## Produits

- Un produit s'ouvre par décision du propriétaire, dans les limites de [`STRATEGIE.md`](STRATEGIE.md).
- Un nouveau projet part des choix de [`STACK.md`](STACK.md) ; un écart à un choix obligatoire s'écrit dans son dépôt.

## Commits

- Chaque commit est signé (`Signed-off-by`).

## Noms

- Aucun nom d'employeur, de client ou de personne.
