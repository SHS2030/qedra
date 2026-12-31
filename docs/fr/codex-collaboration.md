# Collaborer avec Codex

[English](../codex-collaboration.md) · [Architecture](architecture.md) · [Journal Genesis](../genesis-run.md)

## Rôles et historique

Le mainteneur définit la règle, la base Git, les chemins, le budget et la décision d’intégration. Un agent peut explorer le code, expliquer un échec et proposer une modification dans le périmètre accordé. Les assertions et la reproduction déterminent le verdict. Les mots d’un modèle ne suffisent jamais.

La campagne initiale sans clé a utilisé une correction enregistrée. Le journal historique M6 consigne séparément une invocation SDK le 18 juillet 2026, interrompue avec `LIVE_EXECUTION_FAILED` et `CODEX_UNKNOWN_FAILURE`. Elle a duré 6 967 ms sans produire de fichier modifié, de patch ou de validation. La cause fournisseur reste inconnue. La campagne de maintenance actuelle utilise uniquement la reproduction pour évaluer les corrections.

## Contrat et authentification

L’adaptateur utilise `@openai/codex-sdk` 0.144.3. Vérifier `node --import tsx packages/cli/src/bin.ts doctor --json`. Une clé détectée confirme sa présence, sans garantir sa validité, le budget ou l’accès au service. En son absence, le mode direct retourne le code 40 avec un diagnostic structuré. Les tests isolent les fichiers d’environnement. Ne jamais transmettre la valeur d’une clé dans les arguments, les preuves ou les tickets.

## Autonomie limitée et validation

L’exécution en direct est volontaire. Limiter les écritures à la copie Git, désactiver les approbations interactives et le réseau de la sandbox. La demande prévoit au plus trois essais, 120 secondes par essai et deux évaluations consécutives sans progrès. Chaque essai reste annulable. Les changements d’empreinte, la liste des fichiers, la base Git et les résultats déterministes décident de la poursuite. Refuser tout commit fait par le candidat. Conserver le diff et les diagnostics expurgés avant nettoyage.

Le chemin enregistré associe demande, invariant, base, fichiers et empreinte de la correction. Il utilise les mêmes limites Git et les mêmes validations. Le mode `record-replay` doit rester explicite dans tous les documents.

## Inspecter la demande complète

Après `pnpm demo`, lire la demande effective plutôt qu’une copie contenant une ancienne révision.

```bash
node -e "console.log(JSON.stringify(require('./evidence/repair-request.json'), null, 2))"
pnpm evidence:verify
```

Comparer la loi, le scénario, le contre-exemple et son empreinte, les chemins, la commande de reproduction, la base, les commandes de validation, les plafonds et l’exigence de revue humaine au [contrat original](../codex-collaboration.md#complete-repair-request-artifact). Examiner aussi `repair-report.json`, `recorded-change-set.json`, `repair.diff` et les résultats du scénario.

## Activation ultérieure et règles de preuve

Uniquement après autorisation, charger la clé dans le processus ou le fichier ignoré, contrôler la disponibilité, exécuter l’attaque et confirmer le code 10 avant `node --import tsx packages/cli/src/bin.ts repair TRANSFER_IDEMPOTENCY --live --json`. Conserver les diagnostics `live-repair-*` séparément. Retirer la clé après usage.

Distinguer présence de clé, tentative, réponse, changement de fichiers, validation et approbation. Ne renseigner le modèle, les jetons, les appels et les coûts que s’ils sont observables. Toute valeur inconnue reste absente ou `null`. Une correction validée doit encore faire l’objet d’une revue humaine.
