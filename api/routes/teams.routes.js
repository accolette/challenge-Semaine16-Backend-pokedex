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

router.get("/", getAllTeams);
router.get("/:id", getOneTeam);
router.post("/", authenticate, validateCreationUpdate, createTeam);
router.patch("/:id", authenticate, validateCreationUpdate, updateTeam);
router.delete("/:id", authenticate, deleteOneTeam);

export default router;
