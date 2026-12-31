# Mission fondatrice de QEDRA

Version française commune aux deux documents historiques identiques [GENESIS_MISSION.md](../GENESIS_MISSION.md) et [genesis-prompt.md](../genesis-prompt.md). Les instructions de maintenance actuelles figurent dans [MISSION.md](../../MISSION.md).

Lire les règles du dépôt et la configuration de référence. Planifier, développer, exécuter, diagnostiquer, corriger et répéter jusqu’à satisfaction des critères ou constat d’un blocage externe réel.

## 1. Objectif produit

Créer QEDRA 0.1, outil ouvert de preuve pour le développement autonome. Formaliser une loi, exécuter une attaque reproductible, détecter le défaut, préparer une réparation Codex isolée, ajouter un test de régression, rejouer le contre-exemple, vérifier le résultat et générer un passeport qui exige une approbation humaine.

## 2. Objectif de la compétition

Viser la catégorie outils de développement de l’OpenAI Build Week. Montrer une utilisation réelle de Codex et GPT-5.6, un produit exécutable cohérent, son utilité et un mécanisme original explicable en trois minutes.

## 3. Cas de référence

La loi `TRANSFER_IDEMPOTENCY` interdit un second débit pour une demande identique, y compris après un délai dépassé, un rappel dupliqué ou des requêtes concurrentes. Créer un portefeuille Node.js et TypeScript avec registre, remise à zéro et initialisation déterministes. Initialiser A à 10 000 et B à 5 000 FCFA. Transférer 1 000 avec TX-001, simuler la perte de la réponse après validation et répéter la demande. Préserver l’exemple fautif qui produit 8 000 et 7 000 avec deux débits et deux crédits, au lieu de 9 000 et 6 000 avec une seule paire.

## 4. Contre-exemple structuré

Inclure version du schéma, loi et énoncé, scénario et graine, séquence ordonnée, états attendu et constaté, écritures, fichiers concernés, commande fonctionnelle, révision Git, horodatage et SHA-256.

## 5. Interface de commande

Prévoir aide, texte, JSON et codes stables. Utiliser `doctor` pour les capacités, `init` pour la constitution, `verify` pour le verdict, `attack` pour le contre-exemple, `repair` pour la correction isolée et son diff, `passport` pour les documents JSON et HTML et `demo` pour le parcours complet. Sans authentification, documenter précisément le blocage et utiliser la reproduction déterministe. La correction doit associer identifiant unique, persistance du résultat, transaction atomique et restitution de la première réponse.

## 6. Architecture

Organiser les paquets et applications comme dans [l’architecture](architecture.md). Utiliser TypeScript strict, pnpm, un serveur Node.js léger, SQLite ou une base embarquée déterministe, des schémas, des journaux structurés, des bibliothèques CLI et de tests éprouvées et la licence Apache-2.0.

## 7. Expérience visuelle

Après validation du moteur, présenter la loi, les soldes initiaux, les événements, l’écart attendu et constaté, les fichiers, la réparation, la comparaison, la reproduction et la revue humaine. Conserver un HTML autonome. Ajouter ensuite un client Flutter minimal qui illustre le double débit, la correction et le passeport. Documenter tout obstacle à l’exécution.

## 8. Coûts et autonomie

Mesurer durées, scénarios, commandes, essais, appels, jetons, coûts et seuils lorsque ces informations sont observables. Limiter tentatives, durée et scénarios. Prendre en charge l’annulation et détecter l’absence de progrès.

## 9. Tests

Vérifier les invariants, les schémas, les empreintes, les deux portefeuilles, les répétitions après expiration du délai, les demandes concurrentes, la CLI et la démonstration. Compiler, contrôler le style et vérifier les types sans affaiblir les assertions.

## 10. Documentation et preuves

Présenter dans le README la proposition de valeur, le problème, le mécanisme, le schéma Mermaid, les plateformes, la prise en main, les exemples, la répartition des décisions, les tests, la sécurité, les coûts, les limites, la feuille de route et la licence. Conserver les instructions d’origine, le journal des faits observables, les commandes, les échecs et les corrections. Maintenir les guides de démonstration, d’architecture, de test, de collaboration et de sécurité.

## 11. Intégration continue

Automatiser l’installation, le formatage, le lint, le typage, les tests, la compilation, la démonstration et l’archivage. Le parcours par défaut fonctionne sans secret. Le mode en direct reste protégé, borné et désactivé par défaut.

## 12. Protocole de travail

Inspecter l’environnement, copier la mission, consigner les phases et les obstacles. À chaque étape, développer un ensemble cohérent, tester de façon ciblée puis générale, enregistrer un commit et mettre à jour le journal. Après un échec, conserver la commande et l’erreur, diagnostiquer, corriger, ajouter une régression et vérifier à nouveau.

## 13. Critères d’achèvement

Exiger une installation documentée, un échec reproductible, une correction isolée, une reproduction identique et réussie, des passeports vérifiés, la CI et les tests au vert, aucun secret commité, des limites explicites et un historique consultable. Rendre compte des fichiers, de l’architecture, des commandes, des résultats, de l’état du SDK, de la révision et du niveau de préparation par critère.
