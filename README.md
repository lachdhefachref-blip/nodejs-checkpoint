# Node.js Checkpoint

## Description

Ce projet est un point de contrôle pour apprendre **Node.js** à travers plusieurs exercices guidés.  
Chaque tâche est dans un fichier séparé et démontre l’utilisation de Node.js pour :

- Afficher du texte dans la console
- Créer un serveur web
- Manipuler le système de fichiers
- Générer des mots de passe aléatoires
- Envoyer des emails

---

## 📂 Structure du projet
nodejs-checkpoint/
│
├─ hello-world.js # Affiche "HELLO WORLD"
├─ server.js # Crée un serveur sur le port 3000
├─ write-file.js # Crée et écrit "welcome.txt"
├─ read-file.js # Lit le fichier "welcome.txt"
├─ password-generator.js # Génère un mot de passe aléatoire
├─ email-sender.js # Envoie un email (test avec Ethereal)
├─ package.json # Dépendances et infos du projet
└─ README.md # Ce fichier


---

## 💻 Instructions pour exécuter

1. **Installer les dépendances** :

```bash
npm install

Exécuter chaque fichier Node.js :

Hello World :

node hello-world.js

Serveur web :

node server.js

Accéder à http://localhost:3000
 pour voir le résultat.

Manipulation de fichiers :

node write-file.js
node read-file.js

Générateur de mot de passe :

node password-generator.js

Envoi d’email (test) :

node email-sender.js

Un lien d’aperçu est affiché pour vérifier le mail.

## Packages utilisés

generate-password → Pour générer des mots de passe aléatoires

nodemailer → Pour envoyer des emails

fs (File System) → Pour lire et écrire des fichiers (module intégré à Node.js)

http → Pour créer le serveur web (module intégré à Node.js)
