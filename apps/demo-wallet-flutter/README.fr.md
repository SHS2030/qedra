# Portefeuille de démonstration QEDRA

[English](README.md)

Le client Flutter compare six opérations HTTP sur les deux cibles. A et B commencent à 10 000 et 5 000 FCFA. L’exemple fautif produit deux paires d’écritures et des soldes de 8 000 et 7 000. La cible corrigée donne une seule paire et 9 000 et 6 000. Le client indique aussi la disponibilité du passeport et l’approbation humaine en attente.

## Services sans clé

À la racine du dépôt, après installation, exécuter les commandes suivantes.

```bash
pnpm demo
pnpm demo:wallet
```

Le lanceur vérifie les preuves, puis ouvre uniquement sur 127.0.0.1 les portefeuilles en mémoire des ports 3001 et 3002 et le passeport sur 4173. Le troisième service fournit uniquement le HTML du passeport. Garder le terminal ouvert et redémarrer après régénération des preuves. Arrêter avec Ctrl+C. Les soldes sont temporaires.

Utiliser uniquement des données fictives dans une session privée. Ne pas transférer ni exposer ces ports. Si un port est occupé, arrêter uniquement sa propre démonstration ou attendre sa libération. En cas de passeport invalide, préserver les fichiers avant de régénérer les preuves dans une copie propre.

## Validation Flutter

Dans le répertoire de cette application, exécuter les commandes suivantes si le SDK est disponible.

```powershell
flutter pub get
dart format --output=none --set-exit-if-changed .
flutter analyze --no-pub
flutter test --no-pub
```

Le transport utilise `dart:io`. L’injection de `WalletScenarioClient` permet aux tests d’interface de fonctionner sans serveur actif. Les lanceurs natifs restent à fournir pour la plateforme de distribution. Une fois le lanceur disponible, les adresses par défaut sont configurables à la compilation.

```powershell
flutter run -d windows `
  --dart-define=QEDRA_VULNERABLE_API=http://127.0.0.1:3001/ `
  --dart-define=QEDRA_FIXED_API=http://127.0.0.1:3002/ `
  --dart-define=QEDRA_PASSPORT_URL=http://127.0.0.1:4173/evidence/passport.html
```

Le statut AVAILABLE indique une réponse HTTP 200. Utiliser `pnpm evidence:verify` pour contrôler l’intégrité du lot.
