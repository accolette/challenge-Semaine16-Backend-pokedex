import { Router } from "express";

import { getAllTeams } from "../controllers/teams.controllers.js";

const router = Router();

router.get("/", getAllTeams);

export default router;
