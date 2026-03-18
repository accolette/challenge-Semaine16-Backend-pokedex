import { Router } from "express";

import { validateCreationUpdate } from "../middlewares/members.middlewares.js";
import {
  authLimiter,
  authenticate,
} from "../middlewares/commons.middlewares.js";
import {
  getAllMembers,
  getOneMember,
  register,
  login,
  aboutMe,
  modifyMe,
} from "../controllers/members.controllers.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Members
 *   description: Gestion des membres
 */

/**
 * @swagger
 * /members:
 *   get:
 *     summary: Liste tous les membres
 *     tags: [Members]
 *     responses:
 *       200:
 *         description: Liste des membres retournée avec succès
 *       404:
 *         description: Aucun membre trouvé
 */
router.get("/", getAllMembers);

/**
 * @swagger
 * /members/me:
 *   get:
 *     summary: Infos de mon compte
 *     tags: [Members]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Infos du membre connecté
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Membre introuvable
 */
router.get("/me", authenticate, aboutMe);
/**
 * @swagger
 * /members/me:
 *   patch:
 *     summary: Modifier mon compte
 *     tags: [Members]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               addTeam:
 *                 type: string
 *                 description: Nom de l'équipe à rejoindre
 *     responses:
 *       201:
 *         description: Compte mis à jour avec succès
 *       400:
 *         description: Aucune donnée à mettre à jour
 *       401:
 *         description: Token manquant ou invalide
 */
router.patch("/me", authenticate, validateCreationUpdate, modifyMe);
/**
 * @swagger
 * /members/register:
 *   post:
 *     summary: Créer un compte membre
 *     tags: [Members]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               team:
 *                 type: string
 *                 description: Nom de l'équipe à rejoindre
 *     responses:
 *       201:
 *         description: Membre créé avec succès
 *       409:
 *         description: Nom d'utilisateur déjà existant
 */
router.post("/register", authLimiter, validateCreationUpdate, register);
/**
 * @swagger
 * /members/login:
 *   post:
 *     summary: Se connecter
 *     tags: [Members]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Connexion réussie, retourne un token JWT
 *       401:
 *         description: Identifiants invalides
 */
router.post("/login", authLimiter, validateCreationUpdate, login);

/**
 * @swagger
 * /members/{id}:
 *   get:
 *     summary: Récupérer un membre par son ID
 *     tags: [Members]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du membre
 *     responses:
 *       200:
 *         description: Membre retourné avec succès
 *       400:
 *         description: ID invalide
 *       404:
 *         description: Membre introuvable
 */
router.get("/:id", getOneMember);

export default router;
