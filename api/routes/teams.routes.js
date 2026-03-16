import { Router } from "express";

import { validateCreation } from "../middlewares/teams.middlewares.js";
import {
  getAllTeams,
  getOneTeam,
  createTeam,
} from "../controllers/teams.controllers.js";

const router = Router();

router.get("/", getAllTeams);
router.get("/:id", getOneTeam);
router.post("/", validateCreation, createTeam);

export default router;
