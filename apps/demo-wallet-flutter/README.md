# QEDRA demo wallet

[Français](README.fr.md)

This minimal Flutter client visualizes the deterministic
`TRANSFER_IDEMPOTENCY` proof against two wallet API targets. It executes the
same six HTTP operations against the deliberately vulnerable target and the
corrected target, then shows:

- initial balances (`A = 10,000`, `B = 5,000` FCFA);
- the duplicate debit before repair (`A = 8,000`, `B = 7,000`, two pairs);
- the exact replay after repair (`A = 9,000`, `B = 6,000`, one pair);
- evidence-passport availability and the mandatory human-approval state.

The production transport uses only `dart:io`. The `WalletScenarioClient`
interface is injected, so widget tests never depend on a live service.

## Validate

```powershell
flutter pub get
dart format --output=none --set-exit-if-changed .
flutter analyze --no-pub
flutter test --no-pub
```

## Endpoint configuration

At the repository root, run `pnpm demo` and then `pnpm demo:wallet`. Keep this terminal open. The launcher verifies the evidence before starting two disposable in-memory wallets on 127.0.0.1 ports 3001 and 3002 and a passport snapshot on port 4173. Only the passport HTML route is served by the third service. Restart after regenerating evidence. Stop with Ctrl+C.

Use only synthetic data in a private local session. Never forward or expose the ports. If a port is busy, stop the conflicting demo you own or wait until it is free. An invalid passport must be preserved for diagnosis before regenerating it in a clean copy.

The Flutter client still requires a generated platform runner. After adding a runner, a distributor may override its default endpoints with compile-time definitions.

```powershell
flutter run -d windows `
  --dart-define=QEDRA_VULNERABLE_API=http://127.0.0.1:3001/ `
  --dart-define=QEDRA_FIXED_API=http://127.0.0.1:3002/ `
  --dart-define=QEDRA_PASSPORT_URL=http://127.0.0.1:4173/evidence/passport.html
```

This vertical slice commits the portable Dart application, transport, and
tests, but not generated operating-system runner boilerplate. Add the desired
Flutter platform runner at distribution time; the validated source remains
platform-neutral except for its `dart:io` HTTP transport.

The client reports a passport as `AVAILABLE` only when its URL returns HTTP 200. Cryptographic passport verification remains the responsibility of QEDRA's
evidence verifier; the UI does not claim that network availability proves
integrity.
