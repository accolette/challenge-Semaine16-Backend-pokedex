import { Router } from "express";

import { validateCreationUpdate } from "../middlewares/teams.middlewares.js";
import {
  getAllPokemons,
  getOnePokemon,
} from "../controllers/pokemons.controllers.js";

const router = Router();

router.get("/", getAllPokemons);
router.get("/:id", getOnePokemon);

export default router;
