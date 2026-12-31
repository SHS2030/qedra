# Développement avec Codex et GPT-5.6

[English](../build-with-codex-gpt-5.6.md)

## Travail de développement

Les notes de l’OpenAI Build Week décrivent un travail de longue durée avec Codex et GPT-5.6. Il a porté sur l’inspection du dépôt et de l’outillage, la traduction de la règle financière en invariant exécutable et la conception de la constitution, des moteurs de scénario et de vérification, de l’isolation Git, de la CLI, du passeport, du tableau de bord et du client Flutter.

L’assistance a aussi couvert le portefeuille fictif, la répétition après expiration du délai, les tests unitaires, d’intégration, adversariaux, de bout en bout et Flutter, le diagnostic des échecs, les correctifs d’infrastructure, la documentation des limites et des menaces, les commits intermédiaires et la reprise après interruption.

## Décisions humaines

Le responsable a conservé la décision sur la loi financière, le cas d’usage, le périmètre du dépôt, les limites de sécurité, la démonstration déterministe et l’obligation d’approbation. Sans preuve d’exécution authentifiée et réussie, aucune réparation par un modèle en direct ne peut être déclarée réussie.

## Reproduction pour le jury

```bash
pnpm install --frozen-lockfile
pnpm demo
pnpm evidence:verify
```

Suivre le [déroulé de trois minutes](demo-script.md). Vérifier le contre-exemple, le changement enregistré en environnement isolé, la même requête après correction, puis les preuves JSON et HTML et l’état d’approbation en attente.

## Interprétation

L’utilisation d’un modèle pour construire QEDRA et l’invocation du SDK depuis QEDRA sont deux événements distincts. Le parcours du jury fonctionne sans clé. Voir [l’historique des modes](codex-collaboration.md) pour l’essai séparé et ses limites. Seule une mesure observée permet de documenter un modèle, un coût ou des jetons.
