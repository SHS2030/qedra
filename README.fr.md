# QEDRA

[![QEDRA CI](https://github.com/SHS2030/qedra/actions/workflows/ci.yml/badge.svg?branch=maintenance%2Fci-recovery)](https://github.com/SHS2030/qedra/actions/workflows/ci.yml?query=branch%3Amaintenance%2Fci-recovery)

[English](README.md) · [Installation Cloud](docs/fr/cloud-validation.md) · [Travaux pratiques](education/README.md) · [FAQ](SUPPORT.md) · [Contribuer](CONTRIBUTING.md) · [Sécurité](SECURITY.md) · [Versions](CHANGELOG.md) · [Feuille de route](ROADMAP.md)

> Le code autonome doit faire ses preuves.

QEDRA aide les équipes à vérifier une correction proposée par un agent. Une loi métier devient un invariant exécutable. QEDRA reproduit une anomalie, conserve son contre-exemple, évalue une correction dans une copie isolée du dépôt puis rejoue la même requête. La personne chargée de la revue reçoit les preuves et décide de la suite.

## Pourquoi QEDRA ?

Une requête peut réussir sur le serveur alors que le client ne reçoit aucune réponse. Une nouvelle tentative risque de provoquer un second débit. L’invariant **TRANSFER_IDEMPOTENCY** interdit de débiter plusieurs fois un portefeuille pour la même demande, y compris après une expiration de délai, un rappel dupliqué ou deux demandes simultanées. Un test qui vérifie seulement la somme des soldes laisserait passer ce défaut.

## Démonstration en trois minutes

Dans une copie propre, avec Git, Node.js 24.18.0 et pnpm 11.13.0, lancer ces commandes sans clé API.

```bash
pnpm install --frozen-lockfile
pnpm demo
pnpm evidence:verify
```

Le portefeuille A contient initialement 10 000 FCFA et B en contient 5 000. Le transfert fictif TX-001 déplace 1 000 FCFA de A vers B. Le scénario provoque un délai dépassé après l’enregistrement, puis renvoie la même demande.

| Observation | Attendu | Exemple fautif | Après correction |
| ----------- | ------: | -------------: | ---------------: |
| A           |   9 000 |          8 000 |            9 000 |
| B           |   6 000 |          7 000 |            6 000 |
| Débits      |       1 |              2 |                1 |
| Crédits     |       1 |              2 |                1 |
| Invariant   |    PASS |           FAIL |             PASS |

Ouvrir `evidence/dashboard/index.html` pour suivre le scénario et `evidence/passport.html` pour examiner les preuves. Le premier FAIL fait partie de la démonstration. La vérification finale doit indiquer VERIFIED. Les fichiers produits sont les suivants.

- `evidence/counterexample.json`
- `evidence/repair-request.json`
- `evidence/recorded-change-set.json`
- `evidence/repair-report.json`
- `evidence/repair.diff`
- `evidence/repair-evidence.json`
- `evidence/replay-result.json`
- `evidence/verification-result.json`
- `evidence/live-repair-blocker.json`
- `evidence/passport.json`
- `evidence/passport.html`
- `evidence/dashboard/data.json`
- `evidence/dashboard/index.html`

Dans le tableau de bord hors ligne, cocher **Show invalid only** pour isoler les contrôles invalides. Le compteur indique leur nombre sans modifier les preuves. Voir la [mission fondatrice](docs/fr/genesis-prompt.md) et le [journal en français](docs/fr/genesis-run.md).

Après la démonstration, `pnpm demo:wallet` démarre les [trois services locaux](apps/demo-wallet-flutter/README.fr.md) du client facultatif. Utiliser uniquement les données fictives. Arrêter avec Ctrl+C.

## Architecture

```mermaid
flowchart TD
  H[Revue humaine] --> C[Constitution YAML]
  C --> CLI[CLI QEDRA] --> S[Scénario HTTP]
  S --> V[Portefeuille vulnérable] --> A[Assertions déterministes]
  A --> E[Contre-exemple horodaté]
  E --> R[Réparation enregistrée ou SDK Codex]
  R --> G[Répertoire Git isolé] --> F[Portefeuille corrigé]
  E --> S
  S --> F --> A
  A --> P[Passeport JSON et HTML]
  E --> P
  G --> P
  P --> D[Tableau de bord]
  P --> H
```

Le portefeuille corrigé conserve la réponse initiale sous un `request_id` unique. La transaction SQLite `BEGIN IMMEDIATE` recherche ce résultat avant toute mutation, écrit atomiquement les mouvements et la réponse, puis restitue le premier résultat à chaque répétition.

## Organisation du dépôt

| Chemin                         | Rôle                                       |
| ------------------------------ | ------------------------------------------ |
| packages/constitution          | Schéma strict et initialisation            |
| packages/scenario-engine       | Simulation du délai et reproduction exacte |
| packages/verification-engine   | Assertions déterministes                   |
| packages/core                  | Portefeuille Fastify et SQLite corrigé     |
| examples/vulnerable-wallet-api | Exemple fautif conservé                    |
| packages/codex-adapter         | SDK officiel et reproduction enregistrée   |
| packages/git-adapter           | Isolation, capture du diff et nettoyage    |
| packages/proof-passport        | Schémas, empreintes et rendus              |
| packages/shared                | Utilitaires communs                        |
| packages/cli                   | Commandes et codes de sortie               |
| apps/evidence-dashboard        | Visionneuse statique sans identifiants     |
| apps/demo-wallet-flutter       | Client de présentation avant et après      |
| constitutions                  | Lois exécutables                           |
| evidence et reports            | Preuves et rapports générés                |

## Environnement

La [configuration de référence](docs/environment.md) comprend Windows 11, Git 2.43.0, Docker Desktop 29.0.1, Flutter 3.44.2 et Dart 3.12.2. La boucle TypeScript fonctionne également sous Linux et utilise `node:sqlite`, d’où Node.js 24. Conserver les versions imposées. Vérifier `node --version`, `pnpm --version` et `git --version`.

## CLI

```text
qedra doctor
qedra init
qedra verify [TRANSFER_IDEMPOTENCY]
qedra attack [TRANSFER_IDEMPOTENCY]
qedra repair [TRANSFER_IDEMPOTENCY] [--replay | --live]
qedra passport [--verify]
qedra demo --replay
```

Pour obtenir un document JSON unique et conserver le code de sortie natif, utiliser le point d’entrée Node.js. Après compilation, utiliser `node dist/packages/cli/src/bin.js`. En PowerShell, consulter `$LASTEXITCODE`.

```powershell
node --import tsx packages/cli/src/bin.ts doctor --json
node --import tsx packages/cli/src/bin.ts init --json
node --import tsx packages/cli/src/bin.ts attack TRANSFER_IDEMPOTENCY --json
node --import tsx packages/cli/src/bin.ts repair TRANSFER_IDEMPOTENCY --replay --json
node --import tsx packages/cli/src/bin.ts passport --verify --json
```

| Code | Signification                                         |
| ---- | ----------------------------------------------------- |
| 0    | Commande réussie ou invariant satisfait               |
| 10   | Violation confirmée, attendue avec l’exemple fautif   |
| 20   | Erreur de configuration ou de syntaxe                 |
| 30   | Échec d’exécution ou de validation                    |
| 40   | Réparation en direct bloquée faute d’authentification |

## Constitution exécutable

Le fichier `constitutions/qedra.yaml` est validé par un schéma.

```yaml
schemaVersion: 1.0.0
name: QEDRA Constitution
invariants:
  - id: TRANSFER_IDEMPOTENCY
    version: 1
    severity: critical
    enabled: true
    statement: >-
      The same transfer request must never debit a wallet more than once,
      including after a network timeout, client retry, duplicate callback,
      or concurrent duplicate request.
    scenario:
      id: transfer-timeout-after-commit-retry
      deterministicSeed: qedra-transfer-idempotency-seed-v1
      expectedState:
        sourceBalance: 9000
        destinationBalance: 6000
        debitEntries: 1
        creditEntries: 1
```

## Contre-exemple

Le document complet conserve la graine déterministe, l’empreinte de la requête, les événements ordonnés, les écritures, les fichiers concernés, la commande de reproduction, la révision Git et l’horodatage. Cet extrait abrégé illustre la différence entre les états.

```json
{
  "schemaVersion": "1.0.0",
  "kind": "qedra.counterexample",
  "invariant": { "id": "TRANSFER_IDEMPOTENCY" },
  "scenario": {
    "id": "transfer-timeout-after-commit-retry",
    "deterministicSeed": "qedra-transfer-idempotency-seed-v1",
    "targetId": "vulnerable-wallet-api"
  },
  "expectedState": {
    "balances": { "A": 9000, "B": 6000 },
    "debitEntries": 1,
    "creditEntries": 1
  },
  "actualState": {
    "balances": { "A": 8000, "B": 7000 },
    "debitEntries": 2,
    "creditEntries": 2
  }
}
```

## Modes de réparation

### Reproduction déterministe

Après l’attaque, `pnpm --silent qedra repair TRANSFER_IDEMPOTENCY --replay` applique une correction enregistrée dans un répertoire Git temporaire. Le moteur valide les fichiers et rejoue le scénario. Cette procédure ne sollicite aucun modèle.

### SDK Codex en direct

Le mode facultatif utilise `@openai/codex-sdk`. Son environnement limite les écritures aux chemins autorisés, désactive le réseau de la sandbox et interdit les approbations interactives. La demande prévoit trois essais au maximum, 120 secondes chacun et un arrêt après deux évaluations consécutives sans progrès. Les validations déterministes rejettent une modification de l’historique Git ou un commit créé par le candidat.

La démonstration Genesis sans clé utilise la reproduction. Un [essai distinct en direct](docs/fr/codex-collaboration.md) a échoué sans produire de correction. Après autorisation et vérification du budget, fournir `OPENAI_API_KEY` dans l’environnement du processus ou dans `.env.local` ignoré par Git. Ne jamais partager sa valeur. Vérifier la disponibilité avec `pnpm --silent qedra doctor --json`, reproduire l’attaque puis demander explicitement `pnpm --silent qedra repair TRANSFER_IDEMPOTENCY --live --json`. Les fichiers `live-repair-request.json`, `live-repair-report.json` et `live-repair.diff` restent séparés du passeport déterministe.

## Passeport et tableau de bord

Le passeport JSON contient les métadonnées Git, les étapes, les empreintes SHA-256, les limites, les mesures observables et `humanApprovalRequired: true`. Le HTML autonome embarque les preuves. Le tableau de bord compare les états, la chronologie et l’identité de la requête. Les métriques inconnues valent `null`. Git ignore les sorties générées et la CI les archive. Vérifier le lot avec `pnpm evidence:verify`. En cas d’échec, conserver les originaux et examiner les fichiers signalés.

## Décisions humaines et automatisées

La personne responsable choisit les lois, le dépôt et les chemins autorisés. L’agent peut proposer une correction isolée. Les assertions déterminent PASS ou FAIL. L’approbation, l’intégration de la correction, les identifiants et la facturation restent sous contrôle humain.

## Tests

```powershell
pnpm install --frozen-lockfile
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test:unit
pnpm test:integration
pnpm test:adversarial
pnpm test:e2e
pnpm build
pnpm demo
pnpm evidence:verify
git status --short
```

Ces contrôles couvrent les schémas, l’altération des preuves, les doublons concurrents, la réouverture de la base, les contrats du SDK, l’isolation Git, la CLI et le tableau de bord.

## Sécurité et coûts

Les processus de validation déterministe excluent les clés API. Les commandes ont des limites de durée, de sortie et de tentatives. Les mesures de coût, de jetons et d’appels sont renseignées uniquement lorsqu’elles sont observables. La CI en direct exige une activation manuelle et un secret protégé. Consulter [SECURITY.md](SECURITY.md).

## Modèle ouvert et limites

Le cœur communautaire couvre les lois, les scénarios, la vérification, la CLI, les contrats de réparation et les preuves portables. Une éventuelle offre commerciale pourrait proposer conservation hébergée et gouvernance. La version 0.1 couvre un invariant et un scénario canonique. L’intégrité SHA-256 ne garantit ni signature ni attestation distante. Le tableau de bord ne permet aucune fusion. Le client Flutter de présentation ne comprend pas les lanceurs natifs et ne constitue pas un portefeuille de production.

## Perspectives et documentation

La [feuille de route](ROADMAP.md) précise les prochaines validations. Les pistes à plus long terme incluent les lois d’autorisation, de confidentialité et de compatibilité des API, la signature des preuves, les environnements isolés multilangages, les évaluations budgétées et les files de revue.

Voir le [résumé](docs/fr/README.fr.md), le [guide Cloud](docs/fr/cloud-validation.md), les [TP](education/README.md) et le [dossier Codex](docs/oss/application.fr.md). Consulter aussi [l’architecture en français](docs/fr/architecture.md), [la démonstration](docs/fr/demo-script.md), [les tests](docs/fr/testing-instructions.md), [la sécurité](docs/fr/threat-model.md) et [l’environnement](docs/fr/environment.md). Les documents historiques en anglais couvrent [l’architecture](docs/architecture.md), [la démonstration](docs/demo-script.md), [les tests](docs/testing-instructions.md), [les risques](docs/threat-model.md) et [la campagne Genesis](docs/genesis-run.md).

## Licence

Le cœur communautaire est distribué sous [licence Apache 2.0](LICENSE).

## Collaboration avec Codex et GPT-5.6

Les [notes de développement](docs/build-with-codex-gpt-5.6.md) expliquent l’assistance au développement et les décisions humaines. L’identité du modèle durant une réparation en direct ne peut être consignée que si elle est observable.
