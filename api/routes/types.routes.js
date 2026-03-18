import { Router } from "express";

import { getAllTypes, getOneType } from "../controllers/types.controllers.js";

const router = Router();
/**
 * @swagger
 * tags:
 *   name: Types
 *   description: Consultation des types de Pokémons
 */

/**
 * @swagger
 * /types:
 *   get:
 *     summary: Liste tous les types
 *     tags: [Types]
 *     responses:
 *       200:
 *         description: Liste des types retournée avec succès
 *       404:
 *         description: Aucun type trouvé
 */
router.get("/", getAllTypes);
/**
 * @swagger
 * /types/{id}:
 *   get:
 *     summary: Récupérer un type par son ID
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Type retourné avec succès
 *       404:
 *         description: Type introuvable
 */
router.get("/:id", getOneType);

export default router;
