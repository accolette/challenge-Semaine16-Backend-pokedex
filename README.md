# Pokédex — REST API

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express](https://img.shields.io/badge/Express-Framework-black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)
![Sequelize](https://img.shields.io/badge/Sequelize-ORM-lightblue)

English below 👇

---

# 🇫🇷 Pokédex — API de gestion d’équipes Pokémon

## Présentation

Ce projet consiste à développer une **API REST complète** permettant de gérer un Pokédex ainsi que des équipes de Pokémon.

L’objectif est de proposer une API permettant :

* de consulter les Pokémons et leurs types
* de créer et gérer des équipes
* d’ajouter ou retirer des Pokémons d’une équipe
* de gérer des comptes utilisateurs

Le projet met l’accent sur :

* les **bonnes pratiques REST**
* une **architecture MVC claire**
* la **gestion des relations complexes en base**
* la **sécurisation d’une API**
* la **documentation et la maintenabilité**

---

## Stack technique

### Backend

* Node.js
* Express

### Base de données

* PostgreSQL
* Sequelize ORM

### Validation & sécurité

* Joi
* JSON Web Token (JWT)
* Helmet (sécurisation des headers HTTP)
* Express Rate Limit (protection brute force)

---

## Fonctionnalités principales

L’API permet :

### 🧩 Gestion des équipes

* consulter toutes les équipes
* consulter une équipe en détail
* créer une équipe
* modifier une équipe
* supprimer une équipe
* ajouter / retirer des Pokémons

### 🐾 Pokédex

* consulter la liste des Pokémons
* consulter le détail d’un Pokémon
* consulter les types
* consulter les Pokémons par type

### 🔐 Authentification

* inscription utilisateur
* connexion utilisateur
* sécurisation des routes via JWT

---

## 📚 Suivi du projet

👉 [User Stories](docs/user-stories.md)

👉 Daily tracking :

* [J1](docs/daily_tracking_d1.md)
* [J2](docs/daily_tracking_d2.md)
* [J3](docs/daily_tracking_d3.md)


---

## 🔐 Sécurité & bonnes pratiques

Plusieurs mécanismes ont été mis en place :

* CORS configuré (restriction des origines)
* Helmet → sécurisation des headers HTTP
* Rate Limiter → protection contre le brute force
* Limitation du body parsing
* Middleware global de gestion des erreurs (404 + erreurs serveur)
* Validation des données avec Joi
* Hash des mots de passe avec Argon2

---

## 📖 Documentation de l’API

Une documentation interactive est disponible via Swagger :

👉 [http://localhost:PORT/api/docs/](http://localhost:PORT/api/docs/)

Elle permet :

* de visualiser les routes
* de tester les endpoints
* de comprendre les formats de requêtes et réponses

---

## 📊 Logs & suivi

Un système de logs a été mis en place pour :

* tracer les erreurs serveur
* faciliter le debug
* améliorer le suivi en production

Les logs sont centralisés dans un fichier dédié.

---

## 🏗 Architecture du projet

Structure simplifiée :

```
api
│
├── controllers
├── models
├── routes
├── middlewares
├── logs
└── app.js
```

Architecture basée sur MVC :

* **Models** → accès aux données
* **Controllers** → logique métier
* **Routes** → endpoints API
* **Middlewares** → sécurité, logs et gestion des erreurs

---

## 🗄 Base de données

👉 [Modèle logique de données](./docs/conception/MLD.png)

👉 [Modèle conceptuel](./docs/conception/MCD.png)  

---

## 🔌 Exemples d’endpoints

### Authentification

```
POST /auth/register
POST /auth/login
```

### Teams

```
GET /teams
POST /teams
PATCH /teams/:id
DELETE /teams/:id
```

### Pokémons

```
GET /pokemons
GET /pokemons/:id
```

---

## 🧪 Tests

* Tests manuels des endpoints (REST Client)
* Vérification des données en base
* Analyse des logs

---

## ⚙️ Installation

### Prérequis

* Node.js
* PostgreSQL
* npm

### Setup

```bash
npm install
cp .env.example .env
npm run db:create
npm run db:seed
# ou
npm run db:reset
npm run dev
```

---

# 🇬🇧 Pokédex — REST API

## Overview

This project is a **REST API** designed to manage a Pokédex and Pokémon teams.

It allows users to:

* browse Pokémon and types
* create and manage teams
* authenticate and secure access

---

## Technical Stack

Backend

* Node.js
* Express

Database

* PostgreSQL
* Sequelize ORM

Validation & Security

* Joi
* JWT
* Helmet
* Rate Limiting

---

## Security & Best Practices

The API includes:

* configured CORS
* secure HTTP headers (Helmet)
* rate limiting
* request size limitation
* global error handling middleware
* password hashing (Argon2)

---

## API Documentation

Swagger documentation available at:

👉 [http://localhost:PORT/api/docs/](http://localhost:PORT/api/docs/)

---

## Logging System

A logging system is implemented to:

* track server errors
* improve debugging
* monitor production behavior

---

## Installation

```bash
npm install
cp .env.example .env
npm run db:create
npm run db:seed
npm run dev
```


