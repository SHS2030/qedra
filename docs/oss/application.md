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

## Public maintenance record

GitHub repository metadata identifies SHS2030 as the owner of the public, unarchived repository. The account has administrator permissions and automatic merging is disabled. These are verifiable governance facts. Confirm the applicant’s own role and review duties before selecting a maintainer category.

| Contribution                                                                         | How to verify it                                                                                  | What it demonstrates                                             |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [Evidence diagnostics](https://github.com/SHS2030/qedra/commit/1651a04)              | Review the missing HTML and changed artifact assertions.                                          | Regression testing of the reviewer workflow                      |
| [Archive completeness](https://github.com/SHS2030/qedra/actions/runs/52868015734)    | Compare the referenced constitution and generated files with the manifest.                        | Ten independently checked file digests in the downloaded archive |
| [Offline evidence review](https://github.com/SHS2030/qedra/actions/runs/52871863838) | Run the [advanced lab](../../education/README.md), inspect invalid checks and restore the sample. | A repeatable teaching exercise with no paid model calls          |
| [Local wallet services](https://github.com/SHS2030/qedra/commit/2be41b6)             | Inspect the HTTP integration test and the loopback-only launcher.                                 | Reproducible before and after behavior using synthetic balances  |

**Proposed use of support.** Use Codex to triage reproducible reports, draft narrowly scoped regression cases and compare patches against the same invariant. Retain human review of every proposed change. Measure time to reproduce, independent replications and accepted fixes against a documented baseline. No impact estimate is available yet.

## Before applying

The form asks for a first and last name, ChatGPT email, public profile, public repository and primary or core maintainer role. Confirm the role and public visibility of [SHS2030](https://github.com/SHS2030) and the repository. Enter personal details only in the official form and review its terms. Applications are reviewed on a rolling basis.

The program emphasizes critical, widely used software. No numerical threshold appears on the form. CI demonstrates reproducibility. Independent adoption and downstream reliance remain unverified. Collect consented course reports, links to downstream integrations and issues from independent users with dates. Prioritize a second independently tested invariant and external replication before claiming broader impact.
