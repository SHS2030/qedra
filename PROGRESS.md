# Reprise de QEDRA

Branche `maintenance/ci-recovery` issue de `main` à `eb6df01`. Lire AGENTS.md avant de poursuivre. Aucune fusion sans accord explicite.

| Phase                  | État | Résultat                                                                                                                       |
| ---------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| Consignes              | 🟢   | Préférences françaises inscrites dans AGENTS.md                                                                                |
| GitHub Actions         | 🔴   | [Exécution 29782074064](https://github.com/SHS2030/qedra/actions/runs/29782074064) bloquée avant le démarrage pour facturation |
| Validation locale      | 🔵   | Premier essai interrompu par ENOENT dans le stockage pnpm. Nouvel essai avec cache temporaire                                  |
| Documentation bilingue | ⚪   | Comparer les versions et compléter les traductions                                                                             |

## Prochaine action

Lancer `pnpm demo` puis `pnpm evidence:verify` et contrôler `git status --porcelain`. Confirmer le périmètre restant avec le texte intégral de la mission, dont seul le début était accessible.

## Validation locale Linux

Node.js 24.18.0 et pnpm 11.13.0. Premier essai avec le pnpm système interrompu sur `mkdir /home/agent/.local/share/pnpm` (ENOENT). Installation réussie avec `XDG_DATA_HOME=/tmp/qdata XDG_CACHE_HOME=/tmp/qcache pnpm install --frozen-lockfile`. Aucun changement de version dans le projet. Prettier a signalé ce journal, corrigé puis revérifié.

Tests réussis avec les scripts pnpm de la CI, dont 61 unitaires, 4 d’intégration, 3 adversariaux et 4 de bout en bout. Le terminal utilise academy-haskari (403 en écriture). Utiliser le connecteur GitHub SHS2030 pour publier.
