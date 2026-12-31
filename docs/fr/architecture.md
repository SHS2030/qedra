# Architecture de QEDRA 0.1

[English](../architecture.md) · [Démonstration](demo-script.md) · [Tests](testing-instructions.md)

## Objectif et contexte

L’agent propose une modification. Les assertions exécutées localement déterminent PASS ou FAIL. La personne qui examine le résultat conserve le pouvoir d’intégrer la correction. La première version applique ce principe à `TRANSFER_IDEMPOTENCY`.

```mermaid
flowchart TB
    H[Responsable humain] -->|loi et commande| C[CLI QEDRA]
    G[Dépôt Git] -->|constitution, code et révision| C
    C --> D[Exécution déterministe locale]
    C -. sur demande explicite .-> S[SDK Codex authentifié]
    S -. proposition .-> D
    D --> P[Preuves portables]
    P -->|revue| H
```

## Composants et résultats

Dans `packages/`, la CLI orchestre les commandes et leurs codes de retour. Le paquet `constitution` valide le YAML et `scenario-engine` consigne l’ordre des opérations HTTP et l’empreinte des requêtes. Le paquet `verification-engine` confronte les observations à la loi et énumère les violations. Le service `core` fournit les soldes, le registre et la réponse initiale persistante. L’exemple `examples/vulnerable-wallet-api` conserve le défaut de double débit.

Le paquet `codex-adapter` construit la demande et produit une proposition. Le paquet `git-adapter` isole cette proposition, limite les fichiers modifiables, conserve le diff et les résultats des contrôles, puis nettoie le répertoire. Le paquet `proof-passport` valide les documents, calcule les empreintes et produit le HTML autonome. Le tableau de bord statique utilise `index.html` et `data.json`. Le client Flutter présente les observations avant et après réparation.

## Séquence de validation

```mermaid
sequenceDiagram
    actor H as Responsable
    participant C as CLI
    participant S as Scénario
    participant V as API vulnérable
    participant A as Assertions
    participant R as Réparation isolée
    participant F as API corrigée
    H->>C: demo --replay
    C->>S: Charger la loi et la graine
    S->>V: Transfert, délai dépassé, nouvelle tentative
    V-->>A: Soldes et registre
    A-->>C: FAIL et contre-exemple
    C->>R: Appliquer le diff et valider
    R-->>C: Résultats et nettoyage
    C->>S: Vérifier l’identité des requêtes
    S->>F: Rejouer les mêmes opérations
    F-->>A: Soldes et registre
    A-->>C: Verdict déterministe
    C-->>H: Passeport JSON et HTML
```

## Identité du scénario

Les six opérations sont la remise à zéro, l’initialisation de A à 10 000 et de B à 5 000 FCFA, le transfert TX-001 de 1 000 FCFA avec `timeout-after-commit`, la répétition de TX-001, la lecture des soldes et la consultation des écritures de TX-001.

Le moteur sérialise les corps en JSON canonique et calcule le SHA-256 de la séquence ordonnée. Avant de rejouer, il vérifie les identifiants de loi et de scénario, la graine, les noms et l’ordre des événements, les statuts HTTP attendus et l’empreinte. Une requête simplifiée invaliderait la comparaison.

## Persistance et transactions

Le pilote SQLite intégré à Node.js utilise les tables suivantes.

- `wallets(wallet_id PRIMARY KEY, balance)`
- `transfers(request_id PRIMARY KEY, ..., response_json)`
- `ledger(id PRIMARY KEY, request_id, wallet_id, direction, amount, balance_after)`

Après `BEGIN IMMEDIATE`, le service recherche l’identifiant unique dans `transfers`. S’il existe, la première réponse est renvoyée immédiatement. Sinon, le service valide les portefeuilles et la provision, met à jour les deux soldes, inscrit un débit et un crédit, conserve la réponse complète puis valide la transaction atomique. La sérialisation des écritures concurrentes et la clé unique maintiennent l’idempotence entre connexions et après réouverture de la base. L’exemple fautif omet volontairement cette déduplication persistante.

## Limites de la réparation

La demande fixe la loi, le scénario, le chemin et l’empreinte du contre-exemple, la commande de reproduction, le dépôt, le commit de base immuable, le répertoire de travail isolé, les fichiers autorisés, les commandes de validation, les limites de durée, d’essais et d’absence de progrès, ainsi que `humanApprovalRequired: true`.

L’adaptateur crée un répertoire Git détaché. Il refuse les modifications de `.git`, les sorties du périmètre, une base différente et un diff différent de celui enregistré. Les sorties sont bornées. Le nettoyage intervient aussi après un échec. Le processus de réparation ne modifie pas la branche source et ne pousse aucune correction.

### Reproduction enregistrée

La correction est liée à l’identifiant de la demande, à la loi, au commit de base, aux fichiers autorisés et à son empreinte. Elle subit les mêmes contrôles d’isolation qu’une proposition en direct et porte la mention `record-replay`.

### SDK Codex en direct

La détection de `OPENAI_API_KEY` précède tout lancement explicite. Le SDK écrit uniquement dans l’espace isolé, avec `approvalPolicy` réglé sur `never` et le réseau de la sandbox désactivé. Chaque essai est limité dans le temps et annulable. Les validateurs s’exécutent après chaque essai. Si les empreintes de l’espace de travail restent inchangées, le seuil d’absence de progrès interrompt la boucle. Sans authentification, le chemin Genesis renvoie `AUTHENTICATION_REQUIRED` sans ouvrir de session.

## Preuves

```mermaid
flowchart LR
    L[Constitution et Git] --> C[counterexample.json]
    C --> Q[repair-request.json] --> R[repair-report.json]
    D[recorded-change-set.json et repair.diff] --> R
    R --> E[repair-evidence.json] --> P[passport.json]
    C --> V[replay-result.json et verification-result.json] --> P
    R --> P
    L --> P
    P --> H[passport.html]
    P --> T[Tableau de bord]
```

Les schémas Zod sont stricts. Pour calculer l’empreinte du JSON canonique, seul le champ `evidenceHash` propre au document est exclu. Les références aux fichiers utilisent leurs octets réels. Le passeport expose les étapes, Git, les commandes, les limites et les mesures observables. Les valeurs inconnues restent `null`.

Le HTML embarque les preuves et vérifie les empreintes internes du passeport et de la réparation. La commande `qedra passport --verify` contrôle également les schémas, les fichiers référencés et le rendu HTML. SHA-256 détecte les mutations par rapport à une référence fiable. La signature et le journal de transparence restent des pistes futures.

## Frontières de confiance

La personne responsable définit les lois, les accès, les chemins et la décision finale. Le dépôt fournit les sources et les destinations locales déclarées. Toute proposition reste isolée. Les contrôles enfants excluent les clés API et seules leur présence et leur origine sont observables. Les requêtes, les codes de sortie, les assertions, l’état persistant, les différences et les empreintes fondent le verdict. Les interfaces de présentation ne permettent ni approbation ni fusion.

## Échecs et portabilité

Les codes 0, 10, 20, 30 et 40 indiquent respectivement succès, violation confirmée, usage invalide, échec d’exécution ou de validation, et authentification manquante en direct. Les preuves structurées sont écrites atomiquement lorsque possible. L’absence de clé laisse disponibles l’attaque, la reproduction, la vérification et la génération des preuves.

La boucle locale requiert Node.js 24, pnpm et Git. Docker reste facultatif. Flutter constitue un client séparé. La CI ordinaire fonctionne sans secret OpenAI et conserve les preuves sous forme d’archives.
