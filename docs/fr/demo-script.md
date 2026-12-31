# Démonstration de QEDRA en trois minutes

[English](../demo-script.md) · [Installation](cloud-validation.md)

## Préparation

Utiliser une copie propre du dépôt et uniquement les portefeuilles fictifs. Préparer le terminal, la constitution et le navigateur local. Vérifier la disponibilité du mode de reproduction avec les commandes suivantes.

```bash
pnpm install --frozen-lockfile
node --import tsx packages/cli/src/bin.ts doctor --json
pnpm demo
pnpm evidence:verify
```

Attendre une réparation réussie, une reproduction conforme et le statut VERIFIED. Ne jamais projeter des variables d’environnement, des identifiants ou des journaux privés.

## Déroulé

| Temps     | Action et commentaire                                                                                                                                                                                                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0:00–0:30 | Ouvrir `constitutions/qedra.yaml`. Un client qui répète une demande après un délai dépassé doit obtenir le résultat initial sans second débit.                                                                                                                                                                           |
| 0:30–1:00 | Montrer `evidence/counterexample.json`. Le serveur a validé le transfert avant l’expiration du délai. La seconde requête donne 8 000 et 7 000 FCFA, avec deux débits et deux crédits. Montrer l’empreinte de la séquence.                                                                                                |
| 1:00–1:45 | Comparer `evidence/repair-request.json` à `evidence/repair.diff`. Expliquer la base immuable, le répertoire détaché, les fichiers autorisés, les bornes d’exécution, les tests et le nettoyage. La correction enregistrée rend persistante la première réponse sous un identifiant unique dans une transaction atomique. |
| 1:45–2:15 | Dans `evidence/replay-result.json`, montrer l’égalité des empreintes de requêtes. Vérifier 9 000 et 6 000 FCFA, un débit et un crédit.                                                                                                                                                                                   |
| 2:15–2:40 | Montrer `record-replay` et le diagnostic d’authentification. Aucune invocation de modèle en direct ne peut être déduite de cette démonstration. Les métriques indisponibles restent nulles.                                                                                                                              |
| 2:40–3:00 | Ouvrir `evidence/passport.html` et `evidence/dashboard/index.html`. Rapprocher la révision Git, le statut final et l’approbation humaine encore requise.                                                                                                                                                                 |

## Reproduction manuelle

Exécuter les commandes séparément. Le code 10 est attendu uniquement à l’étape de l’attaque. Vérifier avec `echo $?` dans Bash ou `$LASTEXITCODE` dans PowerShell.

```bash
node --import tsx packages/cli/src/bin.ts attack TRANSFER_IDEMPOTENCY --json
node --import tsx packages/cli/src/bin.ts repair TRANSFER_IDEMPOTENCY --replay --json
node --import tsx packages/cli/src/bin.ts verify TRANSFER_IDEMPOTENCY --json
pnpm demo
pnpm evidence:verify
git status --short
```

## Contrôles et reprise

Conserver le contre-exemple, la demande, le changement enregistré, le rapport, le diff, les preuves de réparation, les résultats de reproduction et de vérification, le diagnostic du mode en direct et les passeports JSON et HTML. Vérifier que la constitution correspond à celle du commit présenté et que le dépôt reste propre.

Si une étape échoue, conserver la commande, le code et la sortie d’erreur expurgée. Suivre le [guide de tests](testing-instructions.md). Préserver le lot fautif avant toute nouvelle génération. Si seule l’authentification manque, poursuivre la démonstration déterministe. Le [mode en direct](../../README.fr.md#sdk-codex-en-direct) reste une opération distincte soumise à autorisation et à budget.
