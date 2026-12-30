# Valider QEDRA dans un espace Cloud Linux

[English](../cloud-validation.md)

Depuis une copie propre du dépôt, vérifiez avec `node -v` et `pnpm -v` que vous utilisez Node.js 24.18.0 et pnpm 11.13.0. Commencez normalement par `pnpm install --frozen-lockfile`.

Si l’installation échoue avec `ENOENT` lors de la création de `~/.local/share/pnpm`, vérifiez les droits d’écriture de votre espace de travail. Dans un terminal restreint, attribuez à pnpm un répertoire privé accessible en écriture pour la session avant de réessayer.

```bash
workdir=$(mktemp -d) || exit 1
export XDG_DATA_HOME="$workdir/data"
export XDG_CACHE_HOME="$workdir/cache"
pnpm install --frozen-lockfile
```

Conservez ce terminal pour les contrôles suivants. Le stockage temporaire peut disparaître entre deux sessions. Lorsque les dépendances sont déjà installées, pnpm peut ignorer la création du répertoire. Utilisez donc une copie neuve pour comparer les chemins. Cette solution conserve le fichier de verrouillage et les versions imposées.

## Reproduire la validation déterministe

```bash
(
  set -e
  for gate in format:check lint typecheck test:unit test:integration test:adversarial test:e2e build demo evidence:verify
  do
    pnpm "$gate"
  done
  git status --short
  test -z "$(git status --porcelain --untracked-files=all)"
)
```

Vérifiez que le résultat indique `VERIFIED` et que Git ne signale aucun changement. Ouvrez `evidence/passport.html` pour examiner la reproduction du scénario. Aucune clé API n’est nécessaire. Même après une vérification réussie, toute fusion exige une décision humaine.
