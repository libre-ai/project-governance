# Stack

Avec quoi on construit ici. Une brique entre parce qu'une application en a besoin. Ce que la plateforme fournit ne se remplace pas par une dépendance.

| Statut | Sens |
| --- | --- |
| **Obligatoire** | utilisé par au moins deux dépôts, ou règle de sécurité et de confiance ; s'en écarter demande une raison écrite dans le dépôt |
| **Par défaut** | utilisé par un dépôt ; premier choix pour le suivant |
| **À confirmer** | choix fait, aucune application ne l'a encore éprouvé ; la première qui s'en sert le confirme ou le change |
| **Rien** | aucun besoin constaté ; le déclencheur dit quand rouvrir |

## Socle

| Besoin | Choix | Statut | Écarté, et pourquoi |
| --- | --- | --- | --- |
| Langage | TypeScript strict | Obligatoire | Rust partout : voir plus bas |
| Exécution, paquets, essais, assemblage | Bun, une seule version : celle des images ; l'intégration continue vérifie que `bun --version` la rend, car Bun ignore `packageManager` | Obligatoire | Node, npm et un assembleur : trois outils pour un |
| Format et lint | Biome | Obligatoire | oxlint et oxfmt seuls : ils ne contrôlent ni le HTML ni le CSS |
| Promesse oubliée, dans un produit | oxlint avec les types, deux règles : `no-floating-promises`, `no-misused-promises` | Obligatoire | Biome seul : il manque les promesses rendues par une bibliothèque |
| Format que d'autres programmes lisent, décrit par un document publié | JSON Schema, validateur généré à la construction par Ajv | Obligatoire | Ajv à l'exécution : plus gros, et il génère du code, ce qu'une extension interdit |
| Donnée qui entre, corps d'une requête compris | Valibot | Par défaut | Zod : plusieurs fois plus gros dans un navigateur ; gardé seulement là où le SDK MCP l'impose |

Une application n'a qu'une bibliothèque de validation interne : si le SDK MCP y impose Zod, elle emploie Zod partout.

## Application web

| Besoin | Choix | Statut | Écarté, et pourquoi |
| --- | --- | --- | --- |
| Serveur et routes | `Bun.serve` | Par défaut | Hono : en doublon ; Bun fournit routes, paramètres, cookies, taille maximale, page d'erreur, et de quoi créer et vérifier un jeton CSRF |
| Page sans état | HTML servi tel quel, TypeScript pour le nécessaire | Par défaut | un cadre d'interface |
| Écran à forte édition | React, rendu dans le navigateur ou par le serveur | À confirmer | un second moteur de gabarits |
| Styles | CSS, couleurs et espacements en variables | Par défaut | Tailwind : une étape et un vocabulaire de plus, sans besoin constaté |
| Données, une machine | SQLite par `Bun.SQL` | Par défaut | un serveur de base pour une personne |
| Données, plusieurs personnes | PostgreSQL par `Bun.SQL`, migrations en fichiers SQL numérotés | À confirmer | Drizzle : le SQL reste à connaître, et la même interface sert les deux bases |
| Recherche | plein texte de SQLite (FTS5) ou de PostgreSQL ; FTS5 ignore casse et accents, mais ni les mots-outils, ni « œ », ni les pluriels ; un mot présent dans la moitié des lignes ne pèse plus rien | Par défaut | un moteur de recherche à exploiter |
| Session | identifiant aléatoire de 128 bits au moins ; cookie `Secure`, `HttpOnly`, `SameSite` ; en base, seulement son empreinte et son expiration ; renouvelé à la connexion, révocable par une déconnexion. Jeton porteur seulement si un contrat l'impose : gardé dans la mémoire de la page | À confirmer | un jeton signé pour une seule application |
| Droits vérifiés par un second service | Biscuit | Rien | rouvrir quand ce second service existe |
| Essais de bout en bout | Playwright sur Chromium, Firefox et WebKit ; version 1.65 au minimum pour tourner sous Bun ; navigateurs de son image officielle, de même version, sous un utilisateur ordinaire | Par défaut | `Bun.WebView` : demande Chrome sous Linux, ne couvre pas les trois moteurs |

Ce que `Bun.serve` ne fait pas, à écrire une fois par application : en-têtes de sécurité, attributs des cookies, droits d'accès, contrôle CSRF sur chaque écriture (jeton lié à la session, secret fixé par la configuration), limite des essais de mot de passe, réponse 405, refus d'un corps trop gros, arrêt propre, et attente d'une réponse lente : Bun ferme une connexion muette après dix secondes (`idleTimeout`), `server.timeout(requête, secondes)` l'allonge, et l'application borne elle-même la durée totale. Un service local sans compte n'a pas de jeton CSRF : aucune écriture par `GET` ; une écriture est refusée si `Host` n'est pas un hôte configuré, si `Origin` est `null` ou hors liste, ou s'il manque alors que `Sec-Fetch-Site` annonce un navigateur ; une demande sans aucun des deux vient d'un programme, pas d'une page. La limite de Bun répond 413 sans passer par l'application, donc sans ses en-têtes : l'application contrôle d'abord la sienne, plus basse. La compression revient au frontal.

**Dépendance à Bun.** Plus on utilise ce qu'il fournit, plus il est difficile à quitter. Les appels à la base, aux fichiers et au réseau passent donc par un seul dossier ; le métier n'appelle jamais `Bun` directement.

**Rust** s'emploie dans trois cas : la coquille Tauri et ses accès au système ; un même traitement partagé entre navigateur et natif ; une mesure qui montre que TypeScript ne tient pas le besoin. Cette règle remplace « Rust partout où du contenu est traité ».

**Python** ne sert pas de serveur. Un outil Python tourne dans un conteneur, avec une entrée et une sortie en fichiers.

## Conteneurs : Podman

| Sujet | Règle | Statut |
| --- | --- | --- |
| Moteur | Podman, sans privilèges d'administrateur, sans démon | Obligatoire |
| Recette | fichier `Dockerfile` ; images de base épinglées par l'empreinte qui couvre toutes les architectures ; deux étapes pour une application : `oven/bun:<version>` construit et rejoue les contrôles, `oven/bun:<version>-distroless` exécute, avec un `USER` numérique car elle est en administrateur par défaut ; dépendances installées par `bun install --production --omit=peer`, sinon un outil de développement qu'une dépendance cite en paire facultative y entre (TypeScript, par Valibot) | Obligatoire |
| Exécution | utilisateur ordinaire, système de fichiers en lecture seule (`--read-only --read-only-tmpfs=false`, sinon `/tmp` reste inscriptible), aucune capacité, `no-new-privileges`, mémoire et nombre de tâches bornés : environ deux fois le maximum lu dans `memory.peak` et `pids.peak` après l'essai de charge de l'application (`podman stats` ne montre qu'un instant), écrit dans son README | Par défaut |
| Arrêt | le programme traite `SIGTERM` : il ferme le serveur et la base, puis sort avec le code 0 | Par défaut |
| Secrets | secret Podman monté en fichier, lisible par le seul utilisateur du programme (`uid`, `mode=0400`) ; une variable d'environnement seulement pour un essai | À confirmer |
| Services de développement | `podman-compose`, ports ouverts sur `127.0.0.1` seulement | Par défaut |
| Code ou modèle non fiable | conteneur sans réseau si possible, dépôt en lecture seule, aucun identifiant | Par défaut |
| Installation chez soi | unité systemd par Quadlet | À confirmer |
| Intégration continue | le Docker fourni par GitHub convient pour extraire un binaire ; les images se construisent avec Podman | Par défaut |

L'image est le contrat de déploiement : elle tourne à l'identique sur un poste, chez un hébergeur ou chez la personne. Pas de Kubernetes.

## Bureau et mobile : Tauri

Statut : **À confirmer**. Un gabarit construit six cibles en intégration continue ; aucune n'est qualifiée sur un appareil réel.

**Quand.** D'abord une application web installable. Tauri seulement si l'application doit lire des dossiers de la personne, tourner en arrière-plan, réagir à un raccourci global, ou exige un magasin d'applications.

| Sujet | Règle |
| --- | --- |
| Version | branche 2, version exacte épinglée, 2.11.6 au minimum (avis `GHSA-w28w-mhc8-qvjv`) ; pas la version 3, encore en alpha |
| Interface | la même que sur le web ; elle fonctionne sans Tauri, sauf les accès au système |
| Coquille | aucune règle métier : fenêtres, fichiers, notifications, mises à jour |
| Droits | Tauri permet par défaut toute commande enregistrée à toutes les fenêtres : les commandes sont donc listées dans `AppManifest::commands` (`build.rs`), puis permises une à une, par fenêtre et par système |
| Commande | un verbe précis avec des arguments validés en Rust ; jamais « lire ce chemin » ni « lancer ce programme » |
| Contenu | uniquement les fichiers livrés ; politique `default-src 'self'; connect-src ipc: http://ipc.localhost` et rien de plus sans raison écrite ; aucune page distante, aucun contenu externe dans une fenêtre qui a des droits |
| Isolation | motif d'isolation de Tauri activé dès la première commande |
| Programme embarqué | aucun : un Bun embarqué alourdit l'application et ne couvre pas le mobile |
| Données | SQLite tenu par la coquille, dans le dossier de données de l'application |
| Moteurs | l'affichage dépend du système : WebKitGTK, WKWebView, WebView2, WebView Android ; un essai par moteur avant d'annoncer une cible |
| Mises à jour | bureau : module de mise à jour de Tauri, signé ; mobile : par les magasins seulement. Chaque clé est gardée hors du dépôt avec une copie, car la perdre coupe les mises à jour |
| Identifiant | fixé avant la première publication, il ne change plus |
| Ordre | Linux, Windows, macOS, puis Android et iPhone ; une cible sans certificat ni appareil réel reste « non qualifiée » |

Electron est écarté : il embarque un navigateur complet et ne couvre pas le mobile. On le rouvre si les écarts entre moteurs bloquent un produit.

## Modèles d'IA

| Besoin | Choix | Statut |
| --- | --- | --- |
| Appeler un modèle | une petite interface écrite dans l'application, au format compatible OpenAI, une adresse par fournisseur ; la taille de contexte se règle côté serveur, et un serveur peut couper en silence une demande trop longue | Par défaut |
| Changer de fournisseur | par la personne, jamais en silence ; une panne s'affiche | Obligatoire |
| Sortie d'un modèle | validée par un schéma ; un chiffre ou une citation est contrôlé par le code. Ce contrôle prouve que la citation existe, pas qu'elle répond à la question : l'écran montre toujours le passage dans sa page | Obligatoire |
| Essais | réponses enregistrées, sans réseau ni clé | À confirmer |
| Texte des documents | extraction dans le programme, `unpdf` pour un PDF ; un fil d'exécution de Bun ne borne ni la mémoire ni le réseau : un document venu d'ailleurs se lit dans un fil ou un processus que l'application surveille et arrête (durée, mémoire, pages), dont l'accès au réseau est retiré, **et** dans un conteneur borné ; on lui passe des octets, jamais une adresse | Par défaut |
| Cadre d'agents, mémoire, base vectorielle | — | Rien : rouvrir quand une application échoue sans, essai à l'appui |
| Reconnaissance de texte (OCR) | — | Rien : rouvrir à la première page scannée nécessaire ; comparer Indra, Xberg et Docling, en conteneur |

## Fabrique

| Besoin | Choix | Statut |
| --- | --- | --- |
| Agents de développement | Pi, Claude Code ou Codex ; consignes dans `AGENTS.md` | Obligatoire |
| Spécification | un brief court, avec des critères et leur preuve | Par défaut |
| Relecture d'un produit | un modèle d'un autre fournisseur que l'auteur | Obligatoire |
| Intégration continue | GitHub Actions épinglées par commit, contrôles partagés de ce dépôt | Obligatoire |
| Dépendances | fichier de verrouillage, Dependabot, délai de trois jours | Obligatoire |
| Secrets | jamais dans Git ; détection et blocage à l'envoi activés sur les dépôts publics | Obligatoire |
| Licence d'un commun (fabrique, outil, bibliothèque, composant partagé) | libre, toujours ; Apache-2.0 pour un nouveau dépôt, pour servir aussi une application privée ; un dépôt existant garde la sienne | Obligatoire |
| Licence d'une application | EUPL-1.2 si elle est libre ; sinon, son dépôt dit qu'elle est privée et à qui elle appartient | Obligatoire |
| Licence des textes | CC-BY-4.0 | Par défaut |
| Distribution | versions GitHub reproductibles avec empreintes, puis magasins | À confirmer |

## Exploitation

| Besoin | Choix | Déclencheur |
| --- | --- | --- |
| Hébergement | l'image Podman ; Clever Cloud à Paris en premier candidat | premier service ouvert |
| Journaux | JSON sur la sortie standard, sans donnée personnelle | premier service |
| Sauvegarde | export chiffré de la base et des fichiers, hors de l'hébergeur ; clé gardée ailleurs que la sauvegarde ; **restauré une fois avant d'ouvrir** | avant la première donnée d'une personne |
| Tâches planifiées et files | des tables de la base, lues par le même programme ; règle ci-dessous pour un effet extérieur | rouvrir quand elles ne suffisent plus, mesure à l'appui |
| Fichiers | le disque ; `Bun.S3Client` ensuite | deuxième machine, ou fichiers trop gros |
| Traces et métriques | rien ; OpenTelemetry sera le format | deuxième service qui en appelle un autre |

**Un effet extérieur survit à une coupure.** Une demande qui change le monde s'écrit en deux fois :

1. l'intention d'abord, avec la demande exacte et sa clé d'idempotence, validée sur le disque (SQLite en `synchronous=FULL`) **avant** l'envoi ; le constat ensuite ;
2. un délai dépassé, une connexion coupée ou un arrêt ne disent rien : l'effet est « à vérifier », ni fait ni manqué ; un refus reçu ensuite ne lève pas ce doute ;
3. il est renvoyé à l'identique si la demande est répétable par nature, ou si le service garantit encore la clé ; sinon une relecture peut prouver qu'il existe, jamais qu'il n'existe pas ;
4. à défaut, une personne tranche. Il n'est jamais renvoyé en silence.

## Changer cette page

1. Citer le besoin : dépôt, fichier, critère non satisfait.
2. Vérifier que Bun, le navigateur, la base ou une dépendance présente ne le couvre pas déjà.
3. Lire la licence, dépendances comprises ; écarter ce qui ne tourne pas sans l'éditeur.
4. Essayer trois candidats au plus dans l'application, avec « sans brique » parmi les options.
5. Mesurer la taille et les dépendances ajoutées, le résultat sur les données de l'application, les lignes à changer pour la retirer.
6. Modifier cette page et l'application dans le même mouvement. Une brique propre à une seule application suit les mêmes étapes, mais s'écrit dans son README.

Une brique que plus aucun dépôt n'utilise sort de la page.
