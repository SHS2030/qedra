# Instructor solutions / Corrigés enseignants

## 1

One transfer leaves A at 9,000 and B at 6,000. Two leave 8,000 and 7,000. Both sum to 15,000. Require exactly one debit and one credit for the committed TX-001. The fixture records two of each. A client timeout leaves the server’s first commit intact.

Un transfert laisse 9 000 sur A et 6 000 sur B. Deux transferts donnent 8 000 et 7 000. Les deux sommes valent 15 000. Exiger exactement un débit et un crédit pour TX-001 validé. L’exemple fautif en enregistre deux de chaque. L’expiration du délai côté client laisse intact le premier enregistrement côté serveur.

## 2

Expect 0, 10, 0, 0. Require 10 for the deliberately vulnerable fixture only. Reject 20 and all other unexpected results. Require both request hashes to match and the corrected assertion to pass. A different request would weaken the comparison.

Attendre 0, 10, 0, 0. Exiger 10 uniquement pour l’exemple volontairement fautif. Refuser 20 et tout autre résultat inattendu. Exiger l’égalité des empreintes des requêtes et la réussite de l’assertion après correction. Une requête différente affaiblirait la comparaison.

## 3

Expect VERIFIED, INVALID, VERIFIED. A newline changes the recorded bytes while preserving JSON meaning. The recorded repair uses `record-replay` and `humanApprovalRequired` is true. Reject both claims. Require a human review of the diff and an independent trusted copy of the evidence. Integrity alone cannot authenticate its author.

Attendre VERIFIED, INVALID, VERIFIED. Un saut de ligne modifie les octets sans changer le sens du JSON. La réparation utilise `record-replay` et `humanApprovalRequired` vaut true. Rejeter les deux affirmations. Exiger une revue humaine du diff et une copie indépendante fiable des preuves. L’intégrité seule ne permet pas d’authentifier l’auteur.

## Optional exercise / Exercice facultatif

The filter should show no invalid checks on the verified source. The lab changed a temporary copy. The local server provides a snapshot of the verified HTML. A successful HTTP response shows availability only. Review remains mandatory. Award one point for each observation and one for the distinction between availability and approval.

Le filtre ne doit afficher aucun contrôle invalide sur la source vérifiée. Le TP a modifié une copie temporaire. Le serveur local fournit un instantané du HTML vérifié. Une réponse HTTP réussie prouve seulement la disponibilité. La revue reste obligatoire. Accorder un point par observation et un point pour la distinction entre disponibilité et approbation.
