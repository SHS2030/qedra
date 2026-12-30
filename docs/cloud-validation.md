# Validate QEDRA in a Linux cloud workspace

[Français](fr/cloud-validation.md)

Run from a clean checkout with Node.js 24.18.0 and pnpm 11.13.0. Check both with `node -v` and `pnpm -v`. Normally, start with `pnpm install --frozen-lockfile`.

If installation fails with `ENOENT` while creating `~/.local/share/pnpm`, check whether the workspace allows writes there. In a restricted shell, give pnpm a private writable directory for this session before retrying.

```bash
workdir=$(mktemp -d) || exit 1
export XDG_DATA_HOME="$workdir/data"
export XDG_CACHE_HOME="$workdir/cache"
pnpm install --frozen-lockfile
```

Keep the same shell for the checks below. The temporary store may disappear between sessions. A repeat install with existing dependencies can skip store creation, so use a fresh checkout when comparing paths. This workaround leaves the lockfile and pinned versions intact.

## Reproduce the deterministic job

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

Expect `VERIFIED` and a clean working tree. Open `evidence/passport.html` to review the replay. No API key is required. Successful verification still requires a human decision before merging.
