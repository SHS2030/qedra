# QEDRA lab / Atelier QEDRA

Use a disposable local clone per team, with no credentials, personal data or real payments. Complete [setup](../docs/cloud-validation.md) with Git, Node.js and pnpm. Run `pnpm demo` and `pnpm evidence:verify` before each lab. Never use `--live`. Submit a short report with commands, revision and observations. Grades are out of 10 per lab.

Chaque équipe utilise une copie locale jetable, sans identifiants, données personnelles ni paiements réels. Suivre le [guide d’installation](../docs/fr/cloud-validation.md) avec Git, Node.js et pnpm. Exécuter `pnpm demo` et `pnpm evidence:verify` avant chaque TP. Ne jamais utiliser `--live`. Remettre un bref rapport avec les commandes, la révision et les observations. Chaque TP est noté sur 10.

## 1 · Beginner / Débutant · 45 min

**Software engineering and reliability.** Prerequisites include arithmetic and reading JSON. Explain why a retry after a timeout can violate idempotency. Start with 10,000 and 5,000 FCFA. Predict the balances after a single transfer of 1,000, then after a duplicate. Inspect `actualState` in `evidence/counterexample.json`. Count debits for TX-001. Explain which check detects the failure when the total balance stays constant.

Expected submission and rubric: balance table (4), ledger count (3), testable rule distinguishing both outcomes (3).

**Génie logiciel et fiabilité.** Prérequis, calcul simple et lecture de JSON. Expliquer comment une nouvelle tentative après expiration du délai peut rompre l’idempotence. Partir de 10 000 et 5 000 FCFA. Prédire les soldes après un transfert de 1 000, puis après un doublon. Examiner `actualState` dans `evidence/counterexample.json`. Compter les débits de TX-001. Expliquer quel contrôle révèle le défaut lorsque le solde total reste constant.

Livrable attendu et barème, tableau des soldes (4), décompte des écritures (3), règle testable distinguant les deux résultats (3).

## 2 · Intermediate / Intermédiaire · 60 min

**Software testing and CI.** Complete lab 1 and know shell exit codes. Run the commands below separately. Capture each exit code with `echo $?` immediately after the command in Bash. Read `scenario` in `evidence/verification-result.json`. Compare the two request hashes. Design a CI condition that rejects unexpected outcomes, including a configuration error.

**Tests et intégration continue.** Avoir terminé le TP 1 et connaître les codes de sortie. Exécuter séparément les commandes suivantes. Relever chaque code avec `echo $?` immédiatement après la commande dans Bash. Lire `scenario` dans `evidence/verification-result.json`. Comparer les deux empreintes de requête. Concevoir une condition de CI qui rejette tout résultat inattendu, y compris une erreur de configuration.

```bash
pnpm test:adversarial
node --import tsx packages/cli/src/bin.ts attack TRANSFER_IDEMPOTENCY --json
pnpm demo
pnpm evidence:verify
```

Expected submission and rubric: exit-code trace (3), identical replay evidence (3), explicit success and failure conditions (4).

Livrable attendu et barème, trace des codes (3), preuve de reproduction identique (3), conditions explicites de succès et d’échec (4).

## 3 · Advanced / Avancé · 90 min

**DevSecOps and responsible AI-assisted development.** Complete lab 2 and know how to review a Git diff. Inspect `evidence/repair.diff`, `repair.mode` and `humanApprovalRequired` in the passport. Evaluate this fictional agent claim: “A live model fixed the issue and deployment is approved.” In the disposable clone only, run the following exercise. It changes and restores a temporary copy of the evidence.

**DevSecOps et développement assisté par IA responsable.** Avoir terminé le TP 2 et savoir examiner un diff Git. Examiner `evidence/repair.diff`, puis `repair.mode` et `humanApprovalRequired` dans le passeport. Évaluer cette affirmation fictive d’un agent « Un modèle en direct a corrigé le problème et le déploiement est approuvé. » Exécuter cet exercice uniquement dans la copie jetable. Il modifie puis restaure une copie temporaire des preuves.

```bash
node --import tsx education/check-bundle.ts
```

Expected submission and rubric: invalid and restored verification results (4), review of the agent claim using both fields (4), one residual risk (2).

Livrable attendu et barème, résultats avant et après restauration (4), examen de l’affirmation avec les deux champs (4), un risque résiduel (2).

[Instructor solutions / Corrigés enseignants](solutions.md)

## Optional diagnostic exercise / Exercice facultatif de diagnostic

After lab 3, open `evidence/dashboard/index.html`. Under **Passport integrity**, toggle **Show invalid only**. Explain why a successful check of the original bundle is compatible with the temporary INVALID result. Then run `pnpm demo:wallet` in the isolated clone. Compare the passport at `http://127.0.0.1:4173/evidence/passport.html` with the local file. Stop with Ctrl+C. Never forward ports. Submit the two observations and a justification of the approval decision.

Après le TP 3, ouvrir `evidence/dashboard/index.html`. Dans **Passport integrity**, cocher **Show invalid only**. Expliquer pourquoi le succès du lot original est compatible avec le résultat temporaire INVALID. Exécuter ensuite `pnpm demo:wallet` dans la copie isolée. Comparer le passeport à l’adresse `http://127.0.0.1:4173/evidence/passport.html` au fichier local. Arrêter avec Ctrl+C. Ne jamais transférer les ports. Remettre les deux observations et justifier la décision d’approbation.
