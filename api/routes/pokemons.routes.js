import { Router } from "express";

import {
  getAllPokemons,
  getOnePokemon,
} from "../controllers/pokemons.controllers.js";

const router = Router();

router.get("/", getAllPokemons);
router.get("/:id", getOnePokemon);

export default router;
