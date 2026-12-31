# Codex for Open Source · maintainer brief

[Français](application.fr.md) · [Official form](https://openai.com/form/codex-for-oss/) · [Repository](https://github.com/SHS2030/qedra)

Draft for maintainer review. No application has been submitted.

## Why this work matters

QEDRA helps reviewers answer a concrete question about an agent’s proposed change. When a transfer commits but its response times out, does retrying debit the sender twice? A synthetic wallet exposes the failure, an isolated repair replays the request, and a reviewer can inspect the ledger and verify the evidence locally. Teams and students can reproduce the decision with no API credentials.

The TypeScript CLI connects a versioned constitution, a Fastify/SQLite fixture, deterministic assertions, Git worktrees, an optional Codex SDK adapter and a JSON/HTML passport. The current demonstration covers one invariant. The passport checks integrity and requires human review.

## Maintenance evidence

- [Proof loop](https://github.com/SHS2030/qedra/commit/371fb6c) and [repair attestation](https://github.com/SHS2030/qedra/commit/55eb939) established the workflow.
- [Authentication diagnostics](https://github.com/SHS2030/qedra/commit/43b725a) and [CI recovery](https://github.com/SHS2030/qedra/actions/runs/52866371570) document subsequent maintenance. The latter archived deterministic evidence.
- Codex assisted with reproducing installation failures, running 72 tests and documenting recovery. The deterministic replay does not document a paid live SDK run. See [collaboration records](../codex-collaboration.md).

The maintainer should confirm responsibility for issue triage, review of invariant changes, dependency updates, vulnerability handling and release approval. Planned uses of Codex include regression tests, review of evidence handling and examples for teaching safe agent supervision.

## Before applying

The form asks for a first and last name, ChatGPT email, public profile, public repository and primary or core maintainer role. Confirm the role and public visibility of [SHS2030](https://github.com/SHS2030) and the repository. Enter personal details only in the official form and review its terms. Applications are reviewed on a rolling basis.

The program emphasizes critical, widely used software. No numerical threshold appears on the form. CI demonstrates reproducibility. Independent adoption and downstream reliance remain unverified. Collect consented course reports, links to downstream integrations and issues from independent users with dates. Prioritize a second independently tested invariant and external replication before claiming broader impact.
