# Changelog / Journal des modifications

## Unreleased / Non publié · 0.2.0-rc.1

Proposed SemVer minor candidate for the 0.1.0 workspace. No tag or package has been published by this work.

- Start both in-memory teaching wallets and the verified HTML passport on loopback with `pnpm demo:wallet` after `pnpm demo`. No new credentials or dependencies are required.
- Review failed integrity checks with the dashboard filter, including on narrow screens. Embedded replacement tokens remain literal.
- Diagnostic subprocesses exclude API keys. The CI archive includes the constitution referenced by the passport.
- Passport verification preserves independent checks when HTML is missing. Text output identifies invalid artifacts. Exit codes remain unchanged.
- Added Linux cloud setup instructions and bilingual contribution guidance.
- Reviewers should update snapshots of human-readable diagnostics. Use JSON for automation.

Version mineure candidate proposée selon SemVer pour le dépôt en 0.1.0. Ces travaux ne publient aucun paquet ni étiquette.

- Après `pnpm demo`, lancer `pnpm demo:wallet` pour démarrer les deux portefeuilles fictifs en mémoire et le passeport HTML vérifié sur la boucle locale. Aucun nouvel identifiant ni dépendance supplémentaire.
- Filtrer les contrôles invalides sur le tableau de bord, y compris sur petit écran. Les séquences de remplacement intégrées restent littérales.
- Les sondes de diagnostic excluent les clés API. La CI archive la constitution référencée par le passeport.
- La vérification conserve les contrôles indépendants si le HTML manque. La sortie texte nomme les fichiers invalides. Les codes de sortie restent inchangés.
- Ajout du guide Cloud Linux et des consignes de contribution bilingues.
- Actualiser les instantanés des diagnostics textuels. Utiliser JSON pour l’automatisation.

### Release checks / Contrôles avant publication

Follow [Linux validation](docs/cloud-validation.md), confirm Windows replay and obtain human approval. Scope remains one synthetic wallet invariant. Live repair, signed provenance and production deployment are outside this validation.

Suivre la [validation Linux](docs/fr/cloud-validation.md), confirmer la reproduction sous Windows et obtenir l’accord humain. Le périmètre reste limité à un invariant de portefeuille fictif. La réparation en direct, la provenance signée et le déploiement en production restent hors validation.
