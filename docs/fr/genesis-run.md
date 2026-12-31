# Historique technique Genesis

[Journal original et résultats détaillés](../genesis-run.md) · [Mission](genesis-prompt.md) · [Suivi actuel](../../PROGRESS.md)

Ce relevé distingue la campagne historique sur `genesis/qedra-v0.1` de la maintenance sur `maintenance/ci-recovery`. Les versions de référence figurent dans [l’environnement](environment.md).

## M0 — Établir le point de départ

L’équipe a reproduit la mission dans `docs/genesis-prompt.md`, créé le journal et vérifié la branche, les versions de Node.js, npm, pnpm, Git, Flutter, Dart, Docker et Compose ainsi que l’accès GitHub CLI. Une erreur de propriété Git a été traitée sans changement global.

## M1 — Installer les fondations

Le dépôt a adopté pnpm, TypeScript strict, ESLint, Prettier, Vitest, les scripts de compilation, Apache-2.0 et le SDK officiel 0.144.3. Le premier téléchargement a abouti mais pnpm a signalé `ERR_PNPM_IGNORED_BUILDS`. L’autorisation des scripts d’installation a été limitée à esbuild. Ce problème historique diffère de l’erreur de stockage Cloud ENOENT.

## M2 — Construire la boucle de preuve

La constitution, la sérialisation canonique, les empreintes, les écritures atomiques, le scénario, le vérificateur et les rendus ont été intégrés. L’exemple fautif produit 8 000 et 7 000 FCFA, la version corrigée 9 000 et 6 000. SQLite conserve la première réponse par identifiant et sérialise les écritures concurrentes. Les sept commandes CLI, le tableau de bord et le client Flutter ont été ajoutés. Cinq échecs initiaux ont conduit à isoler les répertoires temporaires et à limiter les paramètres Git aux commandes concernées.

## M3 — Reprendre après interruption

Après une coupure réseau, la reprise a vérifié les instructions, les fichiers, le diff, les processus et les répertoires de travail à partir de `371fb6c`. Les résultats interrompus n’ont pas été présumés acquis. La réparation en copie détachée et l’attestation ont été achevées.

## M4 — Renforcer les contrôles

L’identifiant du scénario, la graine, les commandes et les statuts HTTP ont été alignés. La démonstration vérifie désormais son passeport avant d’annoncer son succès. Les modes direct et enregistré sont exclusifs. Les signaux d’annulation, les limites de fichiers, la base Git et le nettoyage sont pris en compte sans écraser les diagnostics de l’adaptateur.

## M5 — Vérifier les commandes

Le commit `55eb939` a consolidé l’attestation. Deux exemples de test mentionnaient `attack --replay` au lieu de `repair --replay`. Les corrections et les contrôles locaux ont précédé la régénération des preuves sur une révision propre. Un passeport provisoire produit sur des fichiers modifiés ne suffit pas pour attester un commit final.

## M6 — Essai distinct en direct

Le 18 juillet 2026, la reprise depuis `0f9f3e9` a permis une invocation authentifiée du SDK. Après 6 967 ms, elle a retourné `LIVE_EXECUTION_FAILED` et `CODEX_UNKNOWN_FAILURE` sans patch, validation, commit, fusion ni mesure de coût. La cause précise reste indéterminée. La reproduction déterministe a ensuite réussi dans un environnement permettant la création des métadonnées Git nécessaires. La lecture des identifiants a été harmonisée pour les tests isolés.

Les résultats historiques consignent 61 tests unitaires, 4 d’intégration, 3 adversariaux, 4 scénarios CLI et 4 tests Flutter réussis. Le passeport de cette campagne comportait neuf références applicables. Ces nombres décrivent la campagne d’origine.

## M7 — Publier et vérifier la provenance

La révision `43b725a` a conservé les diagnostics du mode en direct. Le passeport régénéré sur une copie propre a confirmé les neuf références, les liens de réparation et le HTML. L’empreinte observée était `670726e3a79f17832d34ac72b7bead2d3cd222dfb9fe422b3b52de94d3101935`. Les diagnostics de l’essai distinct ont été préservés. L’ancien blocage de facturation empêchait le démarrage de la CI. Les réussites ultérieures sont consignées dans le [bilan de maintenance](../oss/readiness.md).

Pour reproduire la validation actuelle, suivre le [guide de tests](testing-instructions.md) et vérifier la révision du nouveau passeport.
