# Modèle de menace de QEDRA

[English](../threat-model.md) · [Signalement confidentiel](../../SECURITY.md)

## Périmètre et objectifs

Protéger le dépôt source, les identifiants, les portefeuilles fictifs, les décisions de revue et l’intégrité des preuves. Éviter les doubles débits, conserver le même scénario après réparation, limiter l’autonomie et rendre chaque verdict reproductible. Le système local suppose que l’hôte et les outils de base sont administrés par une personne de confiance.

## Acteurs et frontières

Le mainteneur définit les lois, sélectionne le dépôt et autorise les accès. Le contributeur apporte des modifications à examiner. Le dépôt, les réponses d’un agent et les correctifs proposés doivent être traités avec prudence. Le SDK externe constitue un domaine de confiance distinct. La CLI orchestre les contrôles. Les interfaces ne peuvent ni approuver ni intégrer les propositions.

```mermaid
flowchart LR
    H[Responsable] --> C[CLI]
    G[Dépôt] --> C
    C --> S[SDK facultatif]
    S --> W[Copie Git isolée]
    G --> W
    W -->|diff et résultats| C
    C --> E[Preuves] --> V[Visionneuse] --> H
```

## Risques, contrôles et limites

| ID  | Risque                              | Contrôle                                                            | Limite résiduelle                               |
| --- | ----------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------- |
| T1  | Débit répété                        | Clé unique, première réponse persistée, transaction immédiate       | Défaut hors scénario                            |
| T2  | Demandes simultanées                | Écriture sérialisée, tests entre connexions                         | Sémantique du stockage SQLite                   |
| T3  | Scénario affaibli                   | Empreinte ordonnée, graine, étapes et statuts contrôlés             | Erreur commune au générateur et au vérificateur |
| T4  | Altération des preuves              | Schémas, empreintes internes et octets des fichiers                 | Absence de signature                            |
| T5  | Succès affirmé sans preuve          | Validateurs et codes déterministes                                  | Règles incomplètes                              |
| T6  | Modification hors périmètre         | Copie détachée, chemins relatifs autorisés, exclusion de .git       | Défaut des outils ou des chemins                |
| T7  | Historique modifié                  | Contrôle de la base, de HEAD et nettoyage                           | Hôte compromis                                  |
| T8  | Diff différent de la proposition    | Empreinte du patch, liaison à la demande, comparaison du diff       | Erreur logique dans le changement approuvé      |
| T9  | Blocage ou saturation               | Limites de temps, de sorties, d’essais et de stagnation, annulation | Arrêt dépendant du système                      |
| T10 | Fuite de clé                        | Détection de présence, exclusion des clés des validations           | Traces externes du SDK ou de l’hôte             |
| T11 | Résultat fictif faute de clé        | AUTHENTICATION_REQUIRED, aucune session, mesures nulles             | Confusion entre les modes                       |
| T12 | Accès réseau de la sandbox          | Écritures limitées, approbations désactivées, sandbox hors réseau   | Service externe distinct                        |
| T13 | Consigne malveillante du dépôt      | Politique fixe, fichiers autorisés, isolation et tests              | Mauvaise modification d’un fichier autorisé     |
| T14 | Contenu HTML non fiable             | Échappement et rendu autonome sans script distant                   | Défaut du navigateur                            |
| T15 | Tableau de bord obsolète            | Schémas, horodatage, intégrité et comparaison des requêtes          | Anciennes copies statiques                      |
| T16 | Secrets dans la CI ordinaire        | Lecture seule, aucun secret, mode en direct manuel                  | Dépendances des actions                         |
| T17 | Contribution externe en mode direct | Déclenchement explicite, booléen et environnement protégé           | Erreur d’un mainteneur autorisé                 |
| T18 | Ajout de fichiers générés           | Règles Git, répertoires dédiés, contrôle final                      | Ajout forcé                                     |
| T19 | Réutilisation de l’exemple fautif   | Exemple séparé et cible explicitement sélectionnée                  | Copie imprudente                                |
| T20 | Dépendance compromise               | Versions verrouillées, installation figée, CI                       | Une version figée peut rester défectueuse       |

## Cycle des identifiants

La CLI recherche la clé dans l’environnement du processus puis dans les fichiers ignorés `.env.local` et `.env`. Elle indique seulement la présence et la catégorie de source. Fournir la clé à courte durée de vie au processus autorisé, puis la retirer. Seule une demande explicite de réparation en direct justifie le passage au SDK. Création, propriété, rotation, révocation, facturation et autorisations relèvent du responsable humain.

## Exécution, preuves et coûts

Avant mutation, exiger une révision Git complète, une copie de travail distincte et reconnue par Git, des limites valides, des chemins normalisés autorisés, un patch lié à la même demande, au même invariant et à la même base, ainsi que des validations déclarées. Le succès vaut uniquement pour les contrôles exécutés en isolation.

Préserver les fichiers originaux. Les écritures atomiques limitent les documents partiels. Vérifier les octets, les empreintes canoniques, le commit et la branche avec `pnpm evidence:verify` et une référence indépendante. Refuser toute approbation en cas de divergence.

La CI ordinaire exclut les secrets. Réserver le mode en direct aux opérateurs autorisés après revue du code et du budget. Les limites de temps et de tentatives réduisent les risques de saturation sans garantir un plafond financier. Les coûts inconnus restent nuls au sens JSON. Prévoir à terme des signatures, une isolation renforcée et une politique de conservation des archives.
