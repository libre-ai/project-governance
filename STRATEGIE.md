# Stratégie

## But

Réduire l'écart entre ce qu'une personne peut imaginer et ce qu'elle a les moyens d'accomplir, avec des logiciels libres qu'elle peut vérifier, faire tourner elle-même et quitter.

## Ce qui nous distingue

**Le modèle propose, le code contrôle, la personne décide.** Une citation se retrouve dans sa source. Un chiffre vient du document. Rien ne part sans accord. Un projet qui n'a pas besoin de cette promesse n'a pas besoin de nous.

## Cinq choix

1. **Publier avant d'ouvrir.** Deux produits ouverts au plus. Un troisième attend qu'un des deux ait une version publiée, ou soit fermé.
2. **Les applications tirent la stack.** [`STACK.md`](STACK.md) enregistre ce qui sert. Aucune brique ne se construit pour plus tard.
3. **Les idées passent par un laboratoire.** Un prototype à la fois, une seule hypothèse, du code jetable. Il devient un produit si une personne extérieure s'en est servie pour une vraie tâche et si le propriétaire le décide.
4. **Contribuer plutôt que refaire.** Dans l'ordre : utiliser, signaler, corriger en amont, écrire une extension, diverger. Seulement pour une brique réellement utilisée ici.
5. **Retirer.** Un dépôt, une règle ou un contrôle sans usage disparaît ; Git garde son histoire.

## Ordre

1. Publier `issue-reporting` 0.1.0 et obtenir un vrai signalement d'une personne extérieure.
2. Corriger ce qu'elle a rencontré, puis publier la suite.
3. Ouvrir un premier prototype de laboratoire : interroger ses propres documents, chaque réponse portant une citation contrôlée par le code.
4. Extraire une brique commune quand deux applications en ont besoin, pas avant.

`pipeau` reste une petite expérimentation : on peut lui prendre du code, pas lui demander un calendrier ni une garantie.

## Réussite et arrêt

| Question | Réussite | Arrêt |
| --- | --- | --- |
| Le produit sert-il ? | une personne extérieure termine une vraie tâche sans aide | trois versions publiées sans aucune : il est fermé |
| La stack aide-t-elle ? | une nouvelle application part de ces choix sans en rouvrir la moitié | une brique contournée deux fois est remplacée ou retirée |
| Peut-on nous quitter ? | une autre personne reconstruit le produit depuis le dépôt seul, et récupère ses données depuis leur export | une version qui échoue à cet essai n'est pas publiée |

## Ce que nous ne faisons pas

- Un catalogue de produits annoncés d'avance.
- Un cadre d'agents, une passerelle de modèles ou une plateforme maison.
- Une qualification d'outils sans application qui les attend.
