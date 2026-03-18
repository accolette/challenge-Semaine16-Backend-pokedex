# 📘 Project Log - Pokédex — Daily Tracking D3

## 🗓 Date

`2026-03-18`

## 🔗 Références

[Fichier de suivi des User Stories](./docs/user-stories.md)
User Story : US complètes + bonus

---

# 1️⃣ Objectif(s) du jour

* Améliorer la sécurité de l’API
* Documenter l’API
* Consolider la qualité globale du projet

---

# 2️⃣ Travail réalisé

### 🔹 Dev

* Ajout d’un middleware de logs pour le suivi des erreurs
* Sécurisation de l’API :
  * configuration du CORS (restriction des origines)
  * ajout de Helmet (headers HTTP sécurisés)
  * mise en place d’un rate limiter (protection brute force)
  * limitation du body parsing

* Amélioration globale du code :
  * ajout de commentaires
  * revue et ajustements suite à analyse (Copilot)

* Mise en place de Swagger pour documenter l’API
  * documentation accessible via `/api/docs`

### 🔹 Gestion / Organisation

* Mise à jour du suivi des User Stories (progression complète)
* Structuration et amélioration de la lisibilité du projet

### 🔹 Communication

* Aucun point particulier à signaler

---

# 3️⃣ Avancement

* ✅ Tâches terminées :

  * US1 à US13 complètes
  * Authentification (JWT)
  * Sécurisation de l’API (CORS, Helmet, Rate Limit)
  * Documentation Swagger
  * Mise en place des logs

* ⏳ Restant à faire :
  * Gestion des rôles et autorisations avancées
  * Features bonus (recherche, vote, etc.)

---

# 4️⃣ Problèmes / Blocages

Aucun blocage rencontré.

---

# 5️⃣ Analyse & Solutions

* Renforcement de la sécurité globale via middleware (Helmet, Rate Limit, CORS)
* Centralisation des logs pour faciliter le debug et le suivi des erreurs
* Ajout de Swagger pour améliorer la lisibilité et l’usage de l’API

---

# 6️⃣ Décisions techniques

* Choix : Ajouter Helmet et Rate Limiter
* Pourquoi : Sécuriser l’API contre attaques classiques (XSS, brute force)
  
* Choix : Documentation avec Swagger
* Pourquoi : Faciliter les tests et la compréhension de l’API

* Choix : Middleware de logs
* Pourquoi : Améliorer le suivi et le debug des erreurs

---

# 7️⃣ Points techniques travaillés

* Sécurité API (CORS, Helmet, Rate Limit)
* Middleware Express
* Documentation API avec Swagger
* Logging des erreurs
* Amélioration qualité code (review / refacto léger)

---

# 8️⃣ Tests effectués

* [x] Tests manuels
* [ ] Tests unitaires
* [ ] Tests d’intégration
* [x] Vérification BDD
* [x] Logs analysés

Résultat : API sécurisée, stable et documentée.

---

# 9️⃣ Prochaines actions

* Mettre en place les rôles et autorisations
* Sécuriser les accès aux ressources sensibles
* Ajouter des fonctionnalités bonus (recherche, vote…)

---

# 🔎 Commentaire libre

Journée orientée qualité et sécurité. Le projet est maintenant structuré, sécurisé et documenté, prêt pour des évolutions plus avancées.
