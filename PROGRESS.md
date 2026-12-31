# Reprise de QEDRA

Branche `maintenance/ci-recovery` issue de `main` à `eb6df01`. Lire MISSION.md et AGENTS.md avant de poursuivre. Aucune fusion sans autorisation explicite.

| Phase              | État | Résultat                                                                                                                      |
| ------------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------- |
| Consignes et accès | 🟢   | Préférences dans AGENTS.md, publication vérifiée avec le connecteur GitHub SHS2030 au commit 5fdf9cb                          |
| CI                 | 🟢   | [Exécution 52866371570](https://github.com/SHS2030/qedra/actions/runs/52866371570) réussie en 50 s avec archivage des preuves |
| Validation locale  | 🟢   | Installation verrouillée, formatage, lint, typage strict, compilation et 72 tests réussis                                     |
| Preuves            | 🟢   | Démonstration réussie, passeport VERIFIED, empreintes et HTML valides, dépôt propre après exécution                           |
| Documentation      | 🔵   | Guides Linux français et anglais ajoutés, commandes identiques vérifiées avec bash -n. Parité du reste à compléter            |
| Maintenance        | 🟠   | GitHub exécute quatre actions v4 sous Node.js 24 malgré leur cible Node.js 20                                                 |
| Mission initiale   | 🟠   | Sections 1 à 7 dans MISSION.md, fin du message tronquée                                                                       |

## Diagnostic et reproduction

Le [dernier échec historique](https://github.com/SHS2030/qedra/actions/runs/29782074064) sur main précédait tout lancement pour cause de facturation. La branche a réussi sans modification du workflow. La réparation en direct reste facultative et n’a pas été lancée.

Sous Linux avec Node.js 24.18.0 et pnpm 11.13.0, une copie neuve reproduit ENOENT sur `mkdir /home/agent/.local/share/pnpm` avec `pnpm install --frozen-lockfile --offline`. À cache constant et avec les paquets disponibles, seul le changement de XDG_DATA_HOME vers /tmp/qdata suffit à réussir en 3,7 s. Un essai sur des dépendances déjà présentes masque le problème. npm signale pnpm 11.13.0 comme déprécié, sans incompatibilité démontrée ici. Aucun changement de version.

Suivre le [guide Cloud](docs/fr/cloud-validation.md). Prettier a signalé ce journal au premier passage, puis réussi après correction. Tests réussis en local, dont 61 unitaires, 4 d’intégration, 3 adversariaux et 4 de bout en bout.

## Accès et reprise

Utiliser exclusivement le connecteur GitHub personnel SHS2030 pour [SHS2030/qedra](https://github.com/SHS2030/qedra), branche maintenance/ci-recovery. Ne pas utiliser les identifiants du terminal, ni modifier les autres comptes ou la configuration globale. Le connecteur a publié les guides au commit 99104ab. Le miroir Git local peut avoir des identifiants de commit différents. Vérifier les arbres et la tête distante avant chaque publication sans forcer.

## Prochaine action

Comparer les rubriques de README.md et docs/fr/README.fr.md. Poursuivre l’audit des neuf paquets, des applications et des contrôles CI. Restent les améliorations produit, la documentation bilingue et communautaire, les TP, la préparation de la version candidate et le dossier OpenAI de MISSION.md. Ne publier aucune version officielle sans validation.

## Diagnostics du passeport

🟢 Les tests CLI (4/4), le typage et ESLint passent. Un HTML manquant préserve les vérifications indépendantes. La sortie texte identifie les fichiers invalides. Code 30 conservé. Prochaine action immédiate, contrôler et publier les guides communautaires.

## Communauté et candidature

🟢 Guides communautaires, modèles GitHub et liens locaux vérifiés. Voir docs/oss/application.fr.md pour les critères du formulaire officiel et les preuves manquantes. 🟠 0.1.1-rc.1 est une proposition dans CHANGELOG.md. Aucune soumission ni publication officielle. Prochaine action, valider les TP sur données fictives.

## Archive de preuves

🟢 La CI de 17cd442 a réussi (exécution 52867301793). Le contrôle des chemins de l’archive couvre 10 références sur 10 après ajout de constitutions/qedra.yaml. Vérifier la prochaine exécution avec le filtre event=push du connecteur SHS2030.
