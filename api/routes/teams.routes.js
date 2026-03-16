import { Router } from "express";

import { getAllTeams, getOneTeam } from "../controllers/teams.controllers.js";

const router = Router();

router.get("/", getAllTeams);
router.get("/:id", getOneTeam);

export default router;
