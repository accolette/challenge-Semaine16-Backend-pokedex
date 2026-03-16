# 📘 Project Log - Pokédex — Daily Tracking D1

## 🗓 Date

`2026-03-16`


## 🔗 Références

[Fichier de suivi des User Stories](./docs/user-stories.md)  
User Story : US-1 à US-3

---

# 1️⃣ Objectif(s) du jour

* Mettre en place l’ORM Sequelize et créer les modèles
* Seed initial de la base de données avec pokémons, types, teams et membres
* Avancer sur les User Stories US1 à US3

---

# 2️⃣ Travail réalisé

### 🔹 Dev

* Création des modèles Sequelize (Pokemon, Type, Team, Member)
* Seed complet de la BDD (`bulkCreate` + relations `addType` / `addPokemon`)
* Mise en place d’un middleware global pour gérer les 404 et autres erreurs
* Ajustements du MCD et du MLD pour refléter la structure réelle des tables

### 🔹 Gestion / Organisation

* Structuration du projet avec `/docs` pour MCD, MLD et ToDo des User Stories

### 🔹 Communication

* Aucun point particulier à signaler

---

# 3️⃣ Avancement

* ✅ Tâches terminées : US1, US2, seed de la BDD, mise en place ORM
* ⏳ Restant à faire : US4 à 13 et bonus

---

# 4️⃣ Problèmes / Blocages


---

# 5️⃣ Analyse & Solutions


---

# 6️⃣ Décisions techniques

---

# 7️⃣ Points techniques travaillés

* Relations `Pokemon ↔ Type` et `Team ↔ Pokemon`
* BulkCreate et `addType` / `addPokemon` pour seed
* Middleware global d’erreurs 404 et générales
* Ajustements MCD / MLD

---

# 8️⃣ Tests effectués

* [x] Tests manuels
* [ ] Tests unitaires
* [ ] Tests d’intégration
* [x] Vérification BDD
* [x] Logs analysés

Résultat : Tous les seeds fonctionnent, relations vérifiées.

---

# 9️⃣ Prochaines actions

Suite des US

---

# 🔎 Commentaire libre : 
