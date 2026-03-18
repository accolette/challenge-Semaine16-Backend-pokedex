import { Router } from "express";

import {
  getAllPokemons,
  getOnePokemon,
} from "../controllers/pokemons.controllers.js";

const router = Router();
/**
 * @swagger
 * tags:
 *   name: Pokemons
 *   description: Consultation des Pokémons
 */

/**
 * @swagger
 * /pokemons:
 *   get:
 *     summary: Liste tous les Pokémons
 *     tags: [Pokemons]
 *     responses:
 *       200:
 *         description: Liste des Pokémons retournée avec succès
 *       404:
 *         description: Aucun Pokémon trouvé
 */
router.get("/", getAllPokemons);
/**
 * @swagger
 * /pokemons/{id}:
 *   get:
 *     summary: Récupérer un Pokémon par son ID
 *     tags: [Pokemons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pokémon retourné avec succès
 *       400:
 *         description: ID invalide
 *       404:
 *         description: Pokémon introuvable
 */
router.get("/:id", getOnePokemon);

export default router;
