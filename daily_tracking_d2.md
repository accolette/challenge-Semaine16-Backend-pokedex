# 📘 Project Log - Pokédex — Daily Tracking D2

## 🗓 Date

`2026-03-17`


## 🔗 Références

[Fichier de suivi des User Stories](./docs/user-stories.md)  
User Story : US-4 à US-13 + bonus auth

---

# 1️⃣ Objectif(s) du jour

* Continuer les User Stories CRUD sur les équipes
* Implémenter les routes Pokémons et Types
* Ajouter un système d’authentification

---

# 2️⃣ Travail réalisé

### 🔹 Dev

* Implémentation complète du CRUD des équipes :
  * modification (US4)
  * ajout de Pokémon (US5)
  * suppression de Pokémon (US6)
  * suppression d’équipe (US7)
  
* Implémentation des routes Pokémons :
  * liste (US8)
  * détail (US9)

* Implémentation des routes Types :
  * liste (US10)
  * détail (US11)
  
* Mise en place des routes membres (GET)
* Implémentation de l’inscription (US12) :
  * validation du mot de passe avec Joi
  * hash avec Argon2
  * choix d’une team à l’inscription

* Implémentation de la connexion (US13)
* Mise en place d’un middleware d’authentification JWT

### 🔹 Gestion / Organisation

* Mise à jour du suivi des User Stories (progression complète version minimale + version attendue)
* Structuration cohérente des routes API

### 🔹 Communication

* 

---

# 3️⃣ Avancement

* ✅ Tâches terminées :

  * US1 à US13 complètes
  * Authentification (JWT)

* ⏳ Restant à faire :
  * Gestion avancée des autorisations (roles)
  * Bonus features (recherche, vote, etc.)

---

# 4️⃣ Problèmes / Blocages

Aucun blocage rencontré.

---

# 5️⃣ Analyse & Solutions

* Centralisation de l’authentification via middleware JWT pour sécuriser les routes membres
* Mutualisation des routes PATCH pour gérer ajout/suppression de Pokémon dans une équipe

---

# 6️⃣ Décisions techniques

* Choix : Authentification avec JWT
* Pourquoi : Standard simple à mettre en place côté API REST
* Choix : Hash des mots de passe avec Argon2
* Pourquoi : Sécurisé et adapté aux bonnes pratiques actuelles

---

# 7️⃣ Points techniques travaillés

* Authentification JWT
* Hash de mot de passe (Argon2)
* Validation des données (Joi)
* Routes REST (GET / POST / PATCH / DELETE)
* Gestion des relations via Sequelize dans les routes

---

# 8️⃣ Tests effectués

* [x] Tests manuels
* [ ] Tests unitaires
* [ ] Tests d’intégration
* [x] Vérification BDD
* [x] Logs analysés

Résultat : Routes fonctionnelles, authentification opérationnelle.

---

# 9️⃣ Prochaines actions

* Mettre en place les autorisations (roles)
* Sécuriser les routes sensibles
* Ajouter des features bonus (recherche, vote…)

---

# 🔎 Commentaire libre

Bonne progression avec finalisation des User Stories principales et mise en place de l’authentification. Base API complète et fonctionnelle.
