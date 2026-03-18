import { Router } from "express";

import { validateCreationUpdate } from "../middlewares/teams.middlewares.js";
import { authenticate } from "../middlewares/commons.middlewares.js";
import {
  getAllTeams,
  getOneTeam,
  createTeam,
  updateTeam,
  deleteOneTeam,
} from "../controllers/teams.controllers.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Teams
 *   description: Gestion des équipes
 */

/**
 * @swagger
 * /teams:
 *   get:
 *     summary: Liste toutes les équipes
 *     tags: [Teams]
 *     responses:
 *       200:
 *         description: Liste des équipes retournée avec succès
 *       404:
 *         description: Aucune équipe trouvée
 */
router.get("/", getAllTeams);
/**
 * @swagger
 * /teams/{id}:
 *   get:
 *     summary: Récupérer une équipe par son ID
 *     tags: [Teams]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Équipe retournée avec succès
 *       404:
 *         description: Équipe introuvable
 */
router.get("/:id", getOneTeam);
/**
 * @swagger
 * /teams:
 *   post:
 *     summary: Créer une équipe
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Équipe créée avec succès
 *       401:
 *         description: Token manquant ou invalide
 */
router.post("/", authenticate, validateCreationUpdate, createTeam);
/**
 * @swagger
 * /teams/{id}:
 *   patch:
 *     summary: Modifier une équipe
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Équipe mise à jour avec succès
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Équipe introuvable
 */
router.patch("/:id", authenticate, validateCreationUpdate, updateTeam);
/**
 * @swagger
 * /teams/{id}:
 *   delete:
 *     summary: Supprimer une équipe
 *     tags: [Teams]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Équipe supprimée avec succès
 *       401:
 *         description: Token manquant ou invalide
 *       404:
 *         description: Équipe introuvable
 */
router.delete("/:id", authenticate, deleteOneTeam);

export default router;
