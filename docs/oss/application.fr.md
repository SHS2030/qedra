# Codex for Open Source · dossier du mainteneur

[English](application.md) · [Formulaire officiel](https://openai.com/form/codex-for-oss/) · [Dépôt](https://github.com/SHS2030/qedra)

Brouillon à valider par le mainteneur. Aucune candidature envoyée.

## Utilité du projet

QEDRA aide la personne qui examine une modification proposée par un agent à répondre à une question concrète. Si un transfert est enregistré mais que sa réponse arrive trop tard, une nouvelle tentative débite-t-elle deux fois le compte émetteur ? Un portefeuille fictif reproduit l’anomalie. Une réparation isolée permet de rejouer la requête, puis de contrôler le registre et les preuves en local. Les équipes et les étudiants peuvent reproduire la décision sans identifiants API.

La CLI TypeScript relie une constitution versionnée, un exemple Fastify/SQLite, des assertions déterministes, des répertoires de travail Git isolés, un adaptateur facultatif du SDK Codex et un passeport JSON/HTML. La démonstration couvre un invariant. Le passeport contrôle l’intégrité et impose une revue humaine.

## Historique de maintenance

- La [boucle de preuve](https://github.com/SHS2030/qedra/commit/371fb6c) et [l’attestation de réparation](https://github.com/SHS2030/qedra/commit/55eb939) ont établi le processus.
- Les [diagnostics d’authentification](https://github.com/SHS2030/qedra/commit/43b725a) puis la [reprise de la CI](https://github.com/SHS2030/qedra/actions/runs/52866371570) documentent la maintenance. La CI a archivé les preuves déterministes.
- Codex a aidé à reproduire l’échec d’installation, à exécuter 72 tests et à documenter la reprise. La reproduction déterministe ne démontre aucune exécution payante du SDK en direct. Voir le [journal de collaboration](../codex-collaboration.md).

Le mainteneur doit confirmer ses responsabilités de triage, de revue des invariants, de suivi des dépendances, de traitement des vulnérabilités et d’approbation des versions. Les usages envisagés de Codex incluent les tests de régression, la revue du traitement des preuves et des exemples de supervision responsable des agents.

## Éléments publics de maintenance

Les métadonnées GitHub identifient SHS2030 comme propriétaire du dépôt public non archivé. Le compte dispose des droits d’administration et la fusion automatique est désactivée. Ces faits documentent la gouvernance. Confirmer le rôle personnel et les responsabilités de revue du candidat avant de sélectionner sa catégorie de maintenance.

| Contribution                                                                   | Vérification                                                                                                 | Portée                                                           |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| [Diagnostics des preuves](https://github.com/SHS2030/qedra/commit/1651a04)     | Examiner les assertions en cas de HTML manquant et de fichier modifié.                                       | Tests de régression du parcours de revue                         |
| [Archive complète](https://github.com/SHS2030/qedra/actions/runs/52868015734)  | Comparer la constitution et les fichiers générés au manifeste.                                               | Dix empreintes contrôlées indépendamment après téléchargement    |
| [Examen hors ligne](https://github.com/SHS2030/qedra/actions/runs/52871863838) | Exécuter le [TP avancé](../../education/README.md), examiner les contrôles invalides et restaurer l’exemple. | Exercice pédagogique reproductible sans appel payant à un modèle |
| [Services locaux](https://github.com/SHS2030/qedra/commit/2be41b6)             | Consulter le test HTTP et le lanceur limité à l’interface de boucle locale.                                  | Comparaison reproductible sur des soldes fictifs                 |

**Usage envisagé du soutien.** Utiliser Codex pour trier les signalements reproductibles, préparer des tests de régression ciblés et comparer les corrections au même invariant. Maintenir la revue humaine de chaque changement proposé. Mesurer le délai de reproduction, les reproductions indépendantes et les correctifs acceptés par rapport à une situation initiale documentée. Aucune estimation d’impact disponible à ce stade.

## Avant de candidater

Le formulaire demande les nom et prénom, l’adresse du compte ChatGPT, le profil public, le dépôt public et le rôle de mainteneur principal ou central. Confirmer le rôle et la visibilité publique de [SHS2030](https://github.com/SHS2030) et du dépôt. Saisir les données personnelles uniquement dans le formulaire officiel et lire les conditions. OpenAI examine les demandes au fil de l’eau.

Le programme privilégie les logiciels critiques largement utilisés. Le formulaire ne précise aucun seuil numérique. La CI démontre la reproductibilité. L’adoption indépendante et la dépendance de projets tiers restent à établir. Recueillir des bilans de cours avec consentement, des liens vers des intégrations et des tickets datés d’utilisateurs indépendants. Privilégier un deuxième invariant testé indépendamment et une reproduction externe avant de revendiquer une portée plus large.
