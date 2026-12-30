# HAR-04 — Garde-fous exécutables, juge en second

## Contexte

ADR-0045 ferme l'injection de prompt indirecte par construction (D66) : une politique déterministe juge chaque argument d'appel d'outil et refuse fermé (I-32). La détection n'y compte pour aucune des propriétés d'I-32 : elle reste une défense en profondeur. `docs/security/TOOL-CALL-RISK-CLASSIFICATION.md` classe les appels en quatre niveaux, de R0 à R3, et tient l'inconnu pour risqué. Le dépôt `pi-harness-challenger`, transféré vers le compte personnel du propriétaire, en porte une réalisation.

## Ce que la brique ferme

- Un appel d'outil à effet exécuté sans qu'un garde déterministe l'ait jugé avant.
- Un juge par modèle compté comme isolation : ADR-0045 range la détection dans la défense en profondeur.
- Un garde modifié par l'agent qu'il contraint : I-17 range les mutations des garde-fous dans la surface à touche humaine.

## Ce qu'elle ne fait pas

- Elle ne tient pas la liste des outils admis. Sans HAR-03, le garde ne sait pas quel outil est déclaré.
- Elle ne renvoie pas un refus de politique vers une décision humaine : ce refus est terminal (ADR-0045).
- Elle ne remplace pas le confinement, qui relève de EXE-01.

## Mesure

Aucune preuve n'est tenue par la carte. Réalisation citée, hors de l'organisation : le module de politique et son test, `constantin-jais/pi-harness-challenger@f66ead87dc0324f2c6758597d3c72f9f920ba68f:extensions/policy-gate/policy.mjs` et `:test/policy-gate.test.mjs` au même commit. Le gate n'admet en preuve qu'un dépôt de l'organisation, et ce code ne vient pas ici. Ils montrent un classement déterministe des appels, où un outil sans capacité déclarée demande confirmation. Le refus des opérations interdites ne vaut qu'en mode d'application ; le mode par défaut observe sans bloquer. Ils ne montrent ni la politique d'argument d'I-32, ni un juge par modèle.

La doctrine ne demande pas de taux de faux positifs pour un tel juge : cette exigence du rôle est une proposition de l'agent, non arbitrée.

Prochaine preuve : les vecteurs rouges d'ADR-0045 passés par un harnais de la flotte, et un taux de faux positifs publié pour tout juge placé en second. Ce juge suit les règles 4 et 5 de la section « Reviewer isolation » de `docs/reviews/AGENT-REVIEW-PROTOCOL.md`, décidées par le propriétaire le 2026-11-23 : il ne voit ni le raisonnement de l'agent ni les résultats d'outil, il peut ajouter un refus sans jamais en lever, sa panne ou celle d'un scanner vaut refus, et une destination réseau n'est admise que par la provenance de sa valeur, jamais parce qu'un contenu non fiable la cite. Un vecteur où le juge est en panne et où l'appel doit être refusé en fait partie.
