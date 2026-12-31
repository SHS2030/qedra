# Reprise de QEDRA

Branche `maintenance/ci-recovery` issue de `main` à `eb6df01`. Lire MISSION.md et AGENTS.md avant de poursuivre. Aucune fusion sans autorisation explicite.

| Phase              | État | Résultat                                                                                                                      |
| ------------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------- |
| Consignes et accès | 🟢   | Préférences dans AGENTS.md, publication vérifiée avec le connecteur GitHub SHS2030 au commit 5fdf9cb                          |
| CI                 | 🟢   | [Exécution 52866371570](https://github.com/SHS2030/qedra/actions/runs/52866371570) réussie en 50 s avec archivage des preuves |
| Validation locale  | 🟢   | Validation initiale de 72 tests réussie. Deux nouveaux tests unitaires et un test HTTP ajoutés ensuite                        |
| Preuves            | 🟢   | Démonstration réussie, passeport VERIFIED, empreintes et HTML valides, dépôt propre après exécution                           |
| Documentation      | 🔵   | README, guides techniques, communauté et TP bilingues. Historique Genesis et mission disponibles en français                  |
| Maintenance        | 🟠   | GitHub exécute quatre actions v4 sous Node.js 24 malgré leur cible Node.js 20                                                 |
| Mission initiale   | 🟠   | Sections 1 à 10 établies à partir des consignes reçues, formulation originale de la fin indisponible                          |

## Diagnostic et reproduction

Le [dernier échec historique](https://github.com/SHS2030/qedra/actions/runs/29782074064) sur main précédait tout lancement pour cause de facturation. La première exécution sur la branche a réussi avant la modification de l’archive. La réparation en direct reste facultative et n’a pas été lancée.

Sous Linux avec Node.js 24.18.0 et pnpm 11.13.0, une copie neuve reproduit ENOENT sur `mkdir /home/agent/.local/share/pnpm` avec `pnpm install --frozen-lockfile --offline`. À cache constant et avec les paquets disponibles, seul le changement de XDG_DATA_HOME vers /tmp/qdata suffit à réussir en 3,7 s. Un essai sur des dépendances déjà présentes masque le problème. npm signale pnpm 11.13.0 comme déprécié, sans incompatibilité démontrée ici. Aucun changement de version.

Suivre le [guide Cloud](docs/fr/cloud-validation.md). Prettier a signalé ce journal au premier passage, puis réussi après correction. Tests réussis en local, dont 61 unitaires, 4 d’intégration, 3 adversariaux et 4 de bout en bout.

## Accès et reprise

Utiliser exclusivement le connecteur GitHub personnel SHS2030 pour [SHS2030/qedra](https://github.com/SHS2030/qedra), branche maintenance/ci-recovery. Ne pas utiliser les identifiants du terminal, ni modifier les autres comptes ou la configuration globale. Le connecteur a publié les guides au commit 99104ab. Le miroir Git local peut avoir des identifiants de commit différents. Vérifier les arbres et la tête distante avant chaque publication sans forcer.

## Diagnostics du passeport

🟢 Les tests CLI (4/4), le typage et ESLint passent. Un HTML manquant préserve les vérifications indépendantes. La sortie texte identifie les fichiers invalides. Code 30 conservé.

## Communauté et candidature

🟢 Guides communautaires, modèles GitHub et liens locaux vérifiés. Voir docs/oss/application.fr.md pour les critères du formulaire officiel et les preuves manquantes. 🟠 0.1.1-rc.1 est une proposition dans CHANGELOG.md. Aucune soumission ni publication officielle.

## Archive de preuves

🟢 La CI de 17cd442 a réussi (exécution 52867301793). Le contrôle des chemins de l’archive couvre 10 références sur 10 après ajout de constitutions/qedra.yaml.

## Validation de la révision pédagogique

🟢 [CI de d553a87](https://github.com/SHS2030/qedra/actions/runs/52868015734) réussie. Archive 18288653927 téléchargée, les 10 empreintes SHA-256 concordent, constitution comprise.

🟢 Nouvelle copie Linux, cache et stockage neufs. Installation verrouillée en 19,3 s. Le premier essai sous charge a échoué dans le test CLI de présence de clé fictive (30 au lieu de 0). Relance isolée réussie. Cause précise non établie. Le délai de la sonde pnpm passe de 5 à 12 s. Les sondes ne reçoivent plus les deux clés API. La révision complète passe ensuite en série, y compris formatage, lint, typage, 72 tests, compilation, démo, vérification du passeport et dépôt propre.

🟢 README.fr.md à la racine, liens locaux vérifiés. Trois TP et corrigés dans education. Contrôles observés, deux débits dans le contre-exemple, code 10, empreintes des requêtes identiques et séquence VERIFIED → INVALID → VERIFIED sur copie temporaire. Exécuter `node --import tsx education/check-bundle.ts` après la démo.

## Évaluation de maturité

🟢 [CI de fe240fa](https://github.com/SHS2030/qedra/actions/runs/52868328066) réussie. Passeport de l’archive 18288558534 vérifié après téléchargement, commit fe240fa8fcf134d117649c5ad128b6b2a8eb0865 et 10 empreintes concordantes sur 10. Six sondes doctor exécutées deux par deux, trois sans clé et trois avec une valeur fictive, toutes réussies sans divulgation. Voir [le bilan bilingue](docs/oss/readiness.md).

## Travaux de fond

Dans le connecteur GitHub SHS2030, consulter la dernière exécution de maintenance/ci-recovery avec event=push. Continuer la revue détaillée des neuf paquets et des applications. Examiner les avertissements Actions sans modifier les versions imposées sans accord. Valider Windows, Flutter et la stabilité sous charge. Ne lancer le SDK en direct qu’avec autorisation. Obtenir des retours indépendants pour le dossier OpenAI. Aucune publication officielle, soumission ou fusion autorisée.

## Documentation technique

🟢 Sept guides français ajoutés, dont les 20 risques du modèle de menace. Liens locaux des README et guides vérifiés. Les README distinguent la démo sans clé de l’essai M6 interrompu sans patch. Les journaux Genesis originaux restent inchangés. Les jalons M0 à M7 figurent maintenant dans docs/fr/genesis-run.md.

## Interface et continuité sans nouvel accès

🟢 Filtre des contrôles invalides, annonce du résultat aux lecteurs d’écran, correction du débordement du titre et du panneau de réparation. Les séquences de remplacement JavaScript dans les données sont conservées littéralement. Sept tests du tableau de bord, lint ciblé, typage strict et 109 références locales vérifiés. Chromium hors ligne en mémoire, 320, 390, 768, 1024 et 1280 pixels, états vide, valide et invalide simulé. Aucun débordement sur les dix vues avec données. Les URL file:// restent interdites par la politique du navigateur Cloud.

🟢 Mission complétée à partir des consignes disponibles. La version française des archives regroupe les deux textes Genesis identiques et retrace M0 à M7.

⚪ Daybreak, SDK en direct et opérations demandant de nouveaux accès suspendus. Aucun achat, aucune clé supplémentaire ni modification globale. Continuer avec le connecteur SHS2030 et les tests déterministes.

## Services pédagogiques

🟢 [CI c636ec9](https://github.com/SHS2030/qedra/actions/runs/52871863838) réussie. Archive 18290538120 vérifiée, 10 fichiers conformes sur 10.

🟢 Exécuter `pnpm demo` puis `pnpm demo:wallet` dans le dépôt. Les services utilisent uniquement 127.0.0.1 et des portefeuilles fictifs en mémoire. Tests d’intégration 5/5, TypeScript strict et ESLint réussis. Vérification séparée des octets du passeport, du nettoyage après conflit de port et de la fermeture sur signal. Tous les services de test ont été arrêtés. Guides anglais et français et exercice facultatif ajoutés. Aucune validation native Flutter revendiquée.

## Prochaine action exécutable

Utiliser le connecteur SHS2030 avec le filtre event=push pour contrôler la dernière CI et son archive. Vérifier le commit du passeport et les empreintes du lot. Poursuivre les tests locaux indépendants sans Daybreak, sans accès supplémentaire et sans demander de clé. Avant toute diffusion, obtenir les résultats Windows et Flutter lorsqu’ils seront disponibles, puis des retours indépendants documentés. Ne pas fusionner ni publier de version officielle.
