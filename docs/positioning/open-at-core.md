<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->

# Open at Core · préserver la maîtrise du travail accompli

**Proposition du 14 décembre 2026** · [Vision 2035](../../vision.md) ·
[Feuille de route](../../ROADMAP.md) · [Décisions en vigueur](../decisions/DECISION-REGISTER.md)

Une personne peut vouloir un résultat immédiat sans jamais installer un serveur,
choisir un modèle ou lire du code. Elle doit pourtant pouvoir changer de prestataire
ou faire reprendre son travail par quelqu’un de son choix. Open at Core décrit
comment protéger cette liberté tout au long de la [vision proposée](../../vision.md).

## Ce que le client doit pouvoir emporter

| Mode | Ce qui doit rester utilisable | Épreuve de sortie |
| --- | --- | --- |
| Utiliser | La production dans un format courant, ses références et ses limites. | Une collègue ouvre le résultat dans son outil habituel et le corrige. |
| Déléguer | L’objectif, les consignes, les actions réalisées, les validations et le travail en attente. | Un autre intervenant reprend la mission après révocation du premier agent, sans hériter de ses accès. |
| Construire | Les sources, la configuration sans secrets, les données autorisées, les tests et la procédure de maintenance. | Une équipe indépendante modifie une fonction, vérifie le résultat et revient à la version précédente. |

Conserver ce qui aide le client à progresser suppose aussi de lui permettre de
refuser la conservation d’une pièce, de retirer un accès et d’effacer les données
concernées jusque dans les procédures de restauration. Partager des méthodes
ne donne aucun droit de publier les documents ou les décisions d’autrui.

## Cinq bénéfices à démontrer

- **Personnalisation.** Une personne adapte le résultat à une contrainte propre
  à son métier sans devoir remplacer tout son environnement.
- **Continuité.** Elle reprend une tâche interrompue sans ressaisir le contexte.
- **Capitalisation.** Elle réutilise une méthode sur un second projet et mesure
  l’effort que cette réutilisation lui a épargné.
- **Vérifiabilité.** Elle retrouve le passage, le calcul ou le contrôle qui
  justifie un résultat et sait ce qui demeure incertain.
- **Appropriation.** Elle peut déléguer la maintenance à un tiers ou poursuivre
  seule, à un coût qu’elle connaît.

La [promesse de marque](../../brand/README.md) reste inchangée. Un bénéfice
ne devient une promesse publique qu’avec des preuves datées et leurs limites.

## Dix libertés à mettre à l’épreuve

Open at Core désigne ici une ouverture de bout en bout. Le tableau propose des
épreuves sur un dossier de référence. Une réussite ne vaut que pour la version,
les outils et les conditions testés. Publier les échecs et les pertes constatées
avec les résultats, sur des exemples dont la diffusion est autorisée.

| Dimension | Épreuve proposée |
| --- | --- |
| Code | Un tiers modifie et redistribue une version selon les licences applicables. |
| Formats | Un lecteur indépendant ouvre la note, les pièces autorisées et leurs liens. |
| Protocoles | Un autre outil ajoute une source via une interface documentée. |
| Modèles | L’équipe remplace le modèle, y compris par un modèle local, puis mesure les écarts sur les mêmes questions. |
| Connaissances | Un lecteur distingue citation, calcul, interprétation et information manquante. |
| Agents | La personne limite une mission, refuse une modification et vérifie que le refus a été respecté. |
| Preuves | Une seconde personne rejoue un contrôle et détecte une citation volontairement altérée. |
| Fabrique | Une équipe indépendante reconstruit le logiciel et livre une correction depuis les sources disponibles. |
| Gouvernance | Un contributeur retrouve le motif d’une décision, son responsable et la voie de contestation. |
| Sortie | Sans compte ni serveur Libre AI, un tiers reprend le dossier, le corrige et transmet sa version. |

## Ce qui justifie un investissement

1. Nommer la personne et le projet aujourd’hui inaccessible ou trop coûteux.
2. Essayer un outil ou un format existant. Documenter précisément ce qui manque.
3. Choisir la plus petite intervention qui supprime cette perte. Une intégration peut suffire.
4. Désigner qui maintiendra la solution, comment la quitter et quel chantier attendra.
5. Arrêter ou réduire le chantier si le bénéfice ne se reproduit pas en usage réel.

Les 41 fiches du [catalogue](../../ecosystem/produits/) décrivent des possibilités.
La feuille de route limite le nombre d’essais simultanés sans retirer de fiche
ni créer d’application supplémentaire.

## Financement et arbitrages

Conserver la parité fonctionnelle entre auto-hébergement et service géré.
Pour tester la viabilité de l’hébergement, mesurer par équipe le coût du calcul,
du stockage, des sauvegardes et du temps de support, puis le comparer au montant
que cette équipe accepterait de payer. Si l’écart persiste, réduire le coût ou
le périmètre du service. L’export et la reprise autonome restent accessibles.

Trois évolutions demanderaient un arbitrage distinct avant mise en œuvre.

- **Portefeuille.** Subordonner les extensions au retour des équipes pilotes
  modifierait la conduite parallèle prévue
  par [ADR-0042](../adr/0042-product-vision-and-realization-method.md).
- **Économie.** Étudier le support, la formation, l’intégration ou le calcul à
  la demande comme revenus supplémentaires exigerait de réexaminer la règle
  du [seul hébergement](../adr/0066-economic-model-hosted-service-only.md).
- **Continuité.** Étendre les [exercices de sortie proposés pour les tiers](../adr/0070-third-party-exit-exercises.md)
  à la disparition de Libre AI implique de tester aussi la reprise du travail
  par une autre personne. L’exercice proposé ne préjuge pas de l’adoption de cet ADR.

Les [invariants](../decisions/INVARIANTS.md), les autorisations de publication
et les décisions existantes continuent de s’appliquer. Ce texte ne vaut ni
signature, ni ouverture de service, ni autorisation de traiter des données réelles.
