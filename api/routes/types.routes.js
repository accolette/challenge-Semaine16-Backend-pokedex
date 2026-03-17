import { Router } from "express";

import { getAllTypes, getOneType } from "../controllers/types.controllers.js";

const router = Router();

router.get("/", getAllTypes);
router.get("/:id", getOneType);

export default router;
