# Reprise de QEDRA

Branche `maintenance/ci-recovery` issue de `main` à `eb6df01`. Lire AGENTS.md avant de poursuivre. Aucune fusion sans autorisation explicite.

| Phase              | État | Résultat                                                                                                                      |
| ------------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------- |
| Consignes et accès | 🟢   | Préférences dans AGENTS.md, publication vérifiée avec le connecteur GitHub SHS2030 au commit 5fdf9cb                          |
| CI                 | 🟢   | [Exécution 52866371570](https://github.com/SHS2030/qedra/actions/runs/52866371570) réussie en 50 s avec archivage des preuves |
| Validation locale  | 🟢   | Installation verrouillée, formatage, lint, typage strict, compilation et 72 tests réussis                                     |
| Preuves            | 🟢   | Démonstration réussie, passeport VERIFIED, empreintes et HTML valides, dépôt propre après exécution                           |
| Documentation      | 🔵   | Guides Linux français et anglais ajoutés, commandes identiques vérifiées avec bash -n. Parité du reste à compléter            |
| Maintenance        | 🟠   | GitHub exécute quatre actions v4 sous Node.js 24 malgré leur cible Node.js 20                                                 |
| Mission initiale   | ⚪   | Seul le début de la pièce jointe était accessible. Obtenir le texte intégral pour vérifier le périmètre restant               |

## Diagnostic et reproduction

Le [dernier échec historique](https://github.com/SHS2030/qedra/actions/runs/29782074064) sur main précédait tout lancement pour cause de facturation. La branche a réussi sans modification du workflow. La réparation en direct reste facultative et n’a pas été lancée.

Sous Linux avec Node.js 24.18.0 et pnpm 11.13.0, une copie neuve reproduit ENOENT sur `mkdir /home/agent/.local/share/pnpm` avec `pnpm install --frozen-lockfile --offline`. À cache constant et avec les paquets disponibles, seul le changement de XDG_DATA_HOME vers /tmp/qdata suffit à réussir en 3,7 s. Un essai sur des dépendances déjà présentes masque le problème. npm signale pnpm 11.13.0 comme déprécié, sans incompatibilité démontrée ici. Aucun changement de version.

Suivre le [guide Cloud](docs/fr/cloud-validation.md). Prettier a signalé ce journal au premier passage, puis réussi après correction. Tests réussis en local, dont 61 unitaires, 4 d’intégration, 3 adversariaux et 4 de bout en bout.

## Prochaine action

Vérifier la dernière publication avec `gh run list -b maintenance/ci-recovery -L 1` puis comparer les rubriques de README.md et docs/fr/README.fr.md et compléter la version française. Examiner ensuite les autres documents publics et les avertissements des actions. Le terminal utilise academy-haskari (403 en écriture). Publier via le connecteur SHS2030, récupérer la branche et vérifier le contenu avant synchronisation.
