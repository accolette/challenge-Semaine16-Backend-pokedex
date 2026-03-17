import { Router } from "express";

import { validateCreationUpdate } from "../middlewares/members.middlewares.js";
import {
  getAllMembers,
  getOneMember,
  register,
  login,
} from "../controllers/members.controllers.js";

const router = Router();

router.get("/", getAllMembers);
router.get("/:id", getOneMember);
router.post("/register", validateCreationUpdate, register);
router.post("/login", login);

export default router;
