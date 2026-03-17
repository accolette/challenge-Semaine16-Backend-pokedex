import { Router } from "express";

import { validateCreationUpdate } from "../middlewares/teams.middlewares.js";
import {
  getAllTeams,
  getOneTeam,
  createTeam,
  updateTeam,
} from "../controllers/teams.controllers.js";

const router = Router();

router.get("/", getAllTeams);
router.get("/:id", getOneTeam);
router.post("/", validateCreationUpdate, createTeam);
router.patch("/:id", validateCreationUpdate, updateTeam);

export default router;
