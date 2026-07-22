# Admin Mission: Save the Network

Jeu éducatif jouable dans un navigateur, conçu pour apprendre et pratiquer l’anglais professionnel appliqué aux métiers de l’informatique et des réseaux.

Le joueur incarne un technicien informatique chargé de résoudre une série d’incidents réalistes en anglais afin de sauver l’infrastructure réseau.

Projet réalisé dans le cadre du module **CMG-ANG1** à l’ETNA.

## Aperçu

**Admin Mission: Save the Network** combine apprentissage linguistique et mise en situation professionnelle.

Le joueur doit analyser des incidents informatiques, comprendre les consignes en anglais et sélectionner les réponses les plus adaptées.

Chaque bonne décision permet de gagner des **Network Points**, tandis qu’une mauvaise réponse peut faire perdre de l’énergie ou du temps.

L’objectif est d’atteindre **12 Network Points** avant que le temps ou l’énergie ne tombe à zéro.

## Fonctionnalités principales

- Jeu entièrement jouable dans un navigateur
- Scénarios inspirés d’incidents informatiques réels
- Questions et réponses en anglais
- Système de points
- Gestion de l’énergie
- Gestion du temps
- Conditions de victoire et de défaite
- Progression pédagogique
- Interface simple et accessible
- Aucun backend requis

## Objectif du jeu

Le joueur incarne un technicien informatique confronté à plusieurs incidents.

Pour gagner, il doit :

- comprendre le problème présenté ;
- identifier la bonne action ;
- choisir la réponse correcte en anglais ;
- conserver suffisamment de temps et d’énergie ;
- atteindre 12 Network Points.

Une mauvaise réponse entraîne une pénalité sur l’énergie ou le temps disponible.

## Objectifs pédagogiques

Le jeu permet de travailler le vocabulaire et les structures grammaticales utiles dans un contexte informatique.

### Vocabulaire informatique

Exemples de notions abordées :

- server
- firewall
- backup
- password
- network
- phishing
- troubleshooting
- service status
- access rights
- security incident

### Grammaire

Le jeu met notamment en pratique les auxiliaires modaux :

- `must`
- `mustn't`
- `should`
- `can`
- `have to`

### Phrases conditionnelles

Exemple :

```text
If the server is down, you must check the service status.
```

Ces structures permettent de formuler des consignes, des obligations, des recommandations et des procédures de dépannage.

## Exemple de situation

```text
Incident:
The server is not responding and users cannot access the application.

Question:
What should you do first?

A. Restart every workstation
B. Check the server status and logs
C. Disable the firewall permanently
D. Delete the latest backup
```

Une bonne réponse augmente le score du joueur, tandis qu’une mauvaise réponse réduit ses ressources.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- API du navigateur
- Serveur HTTP local pour le développement

Le projet ne nécessite ni framework JavaScript ni backend.

## Structure du projet

```text
learning-game/
├── index.html
├── style.css
├── script.js
├── README.md
└── rulebook/
    └── README_RULEBOOK.md
```

La structure exacte peut varier selon la version du projet.

### `index.html`

Contient la structure principale de l’interface du jeu.

### `style.css`

Gère l’apparence visuelle, la mise en page et les différents états de l’interface.

### `script.js`

Contient la logique du jeu :

- gestion des questions ;
- validation des réponses ;
- calcul du score ;
- gestion du temps ;
- gestion de l’énergie ;
- conditions de victoire et de défaite.

### `rulebook/README_RULEBOOK.md`

Présente les règles détaillées et le fonctionnement pédagogique du jeu.

## Installation

### Prérequis

- Python 3, ou tout autre serveur HTTP local
- Un navigateur web moderne

### Cloner le projet

```bash
git clone URL_DU_REPOSITORY
cd learning-game
```

### Lancer le jeu avec Python

Depuis le dossier du projet :

```bash
python3 -m http.server 8080
```

Puis ouvrir dans un navigateur :

```text
http://localhost:8080
```

Sous certains systèmes, la commande peut être :

```bash
python -m http.server 8080
```

## Pourquoi utiliser un serveur local ?

Le projet peut contenir des ressources ou des scripts qui fonctionnent mieux lorsqu’ils sont servis via HTTP plutôt qu’en ouvrant directement le fichier `index.html`.

L’utilisation d’un serveur local permet également de reproduire un environnement plus proche d’un hébergement web réel.

## Utilisation

1. Lancer le serveur HTTP local.
2. Ouvrir l’application dans le navigateur.
3. Lire l’incident affiché.
4. Choisir la réponse la plus appropriée.
5. Observer l’évolution du score, de l’énergie et du temps.
6. Atteindre 12 Network Points avant la fin de la partie.

## Compétences mises en pratique

- Développement frontend en JavaScript
- Manipulation du DOM
- Gestion des événements utilisateur
- Gestion d’état côté client
- Création d’une logique de jeu
- Conception d’une interface interactive
- Mise en place de règles de victoire et de défaite
- Création de contenu pédagogique
- Anglais professionnel appliqué à l’informatique
- Vocabulaire réseau et cybersécurité
- Conception d’une expérience utilisateur simple

## Difficultés techniques

### Gérer plusieurs ressources en parallèle

Le jeu doit suivre simultanément :

- le score ;
- l’énergie ;
- le temps restant ;
- la progression du joueur.

La logique JavaScript centralise ces valeurs et met à jour l’interface après chaque réponse.

### Rendre les questions pédagogiques

Les scénarios doivent être suffisamment réalistes pour représenter un incident informatique, tout en restant accessibles à un apprenant en anglais.

Chaque question associe donc :

- une notion technique ;
- une structure grammaticale ;
- une décision concrète.

### Définir un équilibre de jeu

Le système de récompenses et de pénalités doit maintenir une difficulté suffisante sans rendre la partie frustrante.

L’équilibre repose sur le nombre de points à atteindre et la perte progressive de temps ou d’énergie.

## Limites actuelles

- Nombre de scénarios limité
- Absence de sauvegarde de progression
- Pas de classement
- Pas de niveaux de difficulté
- Pas de mode multijoueur
- Pas de backend
- Pas de tests automatisés

## Améliorations possibles

- Ajouter davantage de scénarios
- Créer plusieurs niveaux de difficulté
- Ajouter des catégories : réseau, cybersécurité, support, système
- Sauvegarder la progression dans `localStorage`
- Ajouter un classement local
- Ajouter des effets sonores
- Ajouter des animations
- Proposer une correction détaillée après chaque réponse
- Ajouter un mode révision
- Ajouter une version mobile améliorée
- Déployer le jeu avec GitHub Pages
- Ajouter des tests automatisés de la logique JavaScript

## Contexte académique

Projet réalisé dans le cadre du module **CMG-ANG1** à l’ETNA.

L’objectif était de créer une activité interactive permettant de renforcer l’anglais professionnel à travers des situations liées à l’administration système, au réseau et au support informatique.

Ce dépôt constitue une sauvegarde personnelle et une présentation du travail réalisé pendant ma formation.

## Ma contribution

J’ai pris en charge la conception et le développement du jeu, notamment :

- la définition du concept ;
- la création des règles ;
- la rédaction des scénarios ;
- la logique de jeu ;
- l’interface utilisateur ;
- l’intégration du contenu pédagogique ;
- la documentation du projet.

## Auteur

**Marosan Nicolae-Ciprian**
