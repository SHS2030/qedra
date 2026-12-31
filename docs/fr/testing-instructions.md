# Validation de QEDRA

[English](../testing-instructions.md) · [Installation et suite complète](cloud-validation.md)

## Contrat et prérequis

Utiliser un dépôt Git propre avec Node.js 24.18.0 et pnpm 11.13.0. Les assertions, le registre, les fichiers et les codes de sortie déterminent le résultat. Aucun secret requis. Conserver les sorties de contrôle et signaler tout test ignoré.

## Séquence complète

```bash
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

Chaque étape doit réussir et la dernière ne doit signaler aucun changement. Le [guide Cloud](cloud-validation.md) fournit une variante Bash qui s’arrête au premier échec.

## Contrôles ciblés

| Commande                | Critère                                                                                                                           |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm format:check`     | Prettier accepte tous les fichiers concernés sur la plateforme courante.                                                          |
| `pnpm lint`             | ESLint ne signale aucune erreur.                                                                                                  |
| `pnpm typecheck`        | TypeScript strict accepte les sources, les TP et les tests.                                                                       |
| `pnpm test:unit`        | Lois, assertions, empreintes canoniques, schémas, contrôles des agents, isolation Git et tableau de bord.                         |
| `pnpm test:integration` | Vérifier la persistance de l’idempotence après réouverture de SQLite.                                                             |
| `pnpm test:adversarial` | Observer la violation reproductible et la résistance de la cible corrigée aux répétitions et à la concurrence.                    |
| `pnpm test:e2e`         | Commandes CLI réelles, JSON exploitable, codes stables, secret fictif absent des sorties, reproduction et intégrité du passeport. |
| `pnpm build`            | Compiler la distribution dans dist sans inclure les tests et les TP.                                                              |

Pour isoler un test, utiliser par exemple `pnpm exec vitest run tests/unit/verification.test.ts`. Les tests CLI définissent `QEDRA_DISABLE_ENV_FILE_AUTH=1` pour ignorer les fichiers locaux. Une clé fictive injectée explicitement reste détectable. La CLI ordinaire examine aussi `.env.local` et `.env`.

## Violation attendue, correction et preuves

Suivre la [reproduction manuelle](demo-script.md#reproduction-manuelle). L’attaque doit retourner 10 et laisser deux débits pour TX-001. La cible corrigée doit retourner 0, avec un débit, un crédit et 9 000 et 6 000 FCFA. Le mode enregistré applique le changement lié à la demande dans un répertoire isolé.

Après la démo, vérifier `evidenceHashValid`, `embeddedRepairHashValid`, `repairArtifactsValid`, `passportHtmlMatches` et chacune des références. L’approbation humaine reste exigée. Exécuter `node --import tsx education/check-bundle.ts` pour vérifier sur une copie temporaire la détection d’une modification et le retour à l’état valide.

## Client Flutter

Dans `apps/demo-wallet-flutter`, avec Flutter 3.44.2 et Dart 3.12.2, exécuter séparément les contrôles suivants.

```bash
flutter pub get
dart format --output=none --set-exit-if-changed .
flutter analyze --no-pub
flutter test --no-pub
```

Les tests de widgets utilisent un client injecté. L’exécution native nécessite des lanceurs de plateforme et des services distincts. Les contrôles TypeScript ne valident pas Flutter.

## CI et diagnostic

GitHub Actions reproduit la suite TypeScript sur Linux et archive les preuves. Le job en direct exige un déclenchement manuel, le booléen correspondant et un secret dans l’environnement protégé `codex-live-repair`. Un job ignoré ne prouve aucune invocation. Les fichiers `evidence/live-repair-*` conservent séparément ses diagnostics.

En cas d’échec, relever commande, code et erreur expurgée. Exécuter `node --import tsx packages/cli/src/bin.ts doctor --json`, vérifier les versions et isoler le test concerné. Préserver les preuves originales. Corriger la cause, ajouter un test de régression, relancer la catégorie concernée, la suite complète puis la démonstration. Examiner le statut Git. Une authentification absente bloque uniquement la réparation en direct.
