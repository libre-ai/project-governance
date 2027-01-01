# Stack

Avec quoi on construit ici. Une brique entre parce qu'une application en a besoin, pas parce qu'elle est populaire.

| Statut | Sens |
| --- | --- |
| **Obligatoire** | brique utilisée par au moins deux dépôts, ou règle de sécurité et de confiance ; s'en écarter demande une raison écrite dans le dépôt |
| **Par défaut** | premier choix d'un nouveau besoin ; une autre brique est permise si un essai la montre meilleure |
| **Rien** | aucun besoin constaté ; le déclencheur dit quand rouvrir la question |

## Applications

| Besoin | Choix | Statut | Pour en sortir |
| --- | --- | --- | --- |
| Langage | TypeScript strict | Obligatoire | — |
| Exécution, paquets, essais | Bun, version épinglée | Obligatoire | les appels propres à Bun restent dans peu de fichiers ; Node exécute le reste |
| Format et lint | Biome | Obligatoire | règles standard, aucune extension maison |
| Données qui entrent | Zod dans le code ; JSON Schema et Ajv pour un format publié | Obligatoire | le schéma JSON est le contrat, pas la bibliothèque |
| Serveur web | Hono, pages rendues par le serveur | Par défaut | interfaces web standard `Request` et `Response` |
| Écran à forte édition | React | Par défaut | réservé à ces écrans ; les autres restent en HTML |
| Styles | Tailwind, couleurs en variables CSS ; CSS seul dans une extension | Par défaut | les variables survivent au changement |
| Données, une machine | SQLite fourni par Bun | Par défaut | fichier lisible par tout client SQLite |
| Données, plusieurs personnes | PostgreSQL et Drizzle | Par défaut | migrations SQL suivies dans le dépôt |
| Recherche | celle de SQLite ou de PostgreSQL | Par défaut | reconstruite depuis les données |
| Fichiers | le disque | Par défaut | une interface de lecture et d'écriture par clé |
| Identité et droits | Biscuit | Par défaut | vérification en un seul module |
| Essais dans un navigateur | Playwright | Par défaut | — |
| Bureau et mobile | Tauri 2 autour de la même interface web | Par défaut | l'interface reste une application web |
| Hébergement | Clever Cloud, région de Paris | Par défaut | une commande de démarrage, PostgreSQL standard, rien de propre à l'hébergeur dans le code |

**Rust** s'emploie dans deux cas : un même traitement doit tourner dans le navigateur et en natif, ou une mesure montre que TypeScript ne tient pas le besoin. Cette règle remplace « Rust partout où du contenu est traité ».

**Python** ne sert pas de serveur. Un outil Python utile tourne dans un processus séparé, avec une entrée et une sortie en fichiers.

## Modèles d'IA

| Besoin | Choix | Statut |
| --- | --- | --- |
| Appeler un modèle | une petite interface écrite dans l'application, au format compatible OpenAI, une adresse par fournisseur | Par défaut |
| Changer de fournisseur | par la personne, jamais en silence ; une panne s'affiche | Obligatoire |
| Sortie d'un modèle | validée par un schéma ; un chiffre ou une citation est contrôlé par le code | Obligatoire |
| Essais | réponses enregistrées, sans réseau ni clé | Par défaut |
| Texte des documents | extraction dans le processus (PDF, DOCX, PPTX) | Par défaut |
| Cadre d'agents, mémoire, base vectorielle | — | Rien : rouvrir quand une application échoue sans, essai à l'appui |
| Reconnaissance de texte (OCR) | — | Rien : rouvrir à la première page scannée nécessaire ; comparer Indra, Xberg et Docling |

## Fabrique

| Besoin | Choix | Statut |
| --- | --- | --- |
| Agents de développement | Pi, Claude Code ou Codex ; consignes dans `AGENTS.md` | Par défaut |
| Spécification | un brief court, avec des critères et leur preuve ; une décision durable a sa page | Par défaut |
| Relecture d'un produit | un modèle d'un autre fournisseur que l'auteur | Obligatoire |
| Code ou modèle non fiable | bac à sable sans identifiants ni autre dépôt (`bubblewrap` sous Linux, conteneur ailleurs) | Par défaut |
| Intégration continue | GitHub Actions épinglées par commit, contrôles partagés de ce dépôt | Obligatoire |
| Dépendances | fichier de verrouillage, Dependabot, délai de trois jours | Obligatoire |
| Secrets | jamais dans Git ; détection et blocage à l'envoi activés sur les dépôts publics | Obligatoire |
| Licences | EUPL-1.2 pour une application, Apache-2.0 pour un outil ou une bibliothèque, CC-BY-4.0 pour les textes | Par défaut |
| Distribution | versions GitHub reproductibles avec empreintes, puis magasins | Par défaut |

## Exploitation

| Besoin | Choix | Déclencheur |
| --- | --- | --- |
| Journaux | JSON sur la sortie standard, sans donnée personnelle | dès le premier service |
| Sauvegarde | export PostgreSQL chiffré hors de l'hébergeur, **restauré une fois avant d'ouvrir** | avant la première donnée d'une personne |
| Traces et métriques | rien ; OpenTelemetry sera le format | deuxième service qui en appelle un autre |
| Tâches durables et files | une table PostgreSQL | rouvrir quand elle ne suffit plus, mesure à l'appui |
| Stockage objet | rien ; l'interface S3 sera le contrat | deuxième machine, ou fichiers trop gros pour le disque |
| Conteneurs, Kubernetes, fédération | rien | un client exige d'installer chez lui |

## Changer cette page

1. Citer le besoin : dépôt, fichier, critère non satisfait.
2. Lire la licence, dépendances comprises ; écarter ce qui ne tourne pas sans l'éditeur.
3. Essayer trois candidats au plus dans l'application, avec « sans brique » parmi les options.
4. Mesurer les dépendances et la taille ajoutées, le résultat sur les données de l'application, les lignes à changer pour la retirer.
5. Modifier cette page et l'application dans le même mouvement.

Une brique que plus aucun dépôt n'utilise sort de la page.
