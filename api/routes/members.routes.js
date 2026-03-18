import { Router } from "express";

import { validateCreationUpdate } from "../middlewares/members.middlewares.js";
import {
  authLimiter,
  authenticate,
} from "../middlewares/commons.middlewares.js";
import {
  getAllMembers,
  getOneMember,
  register,
  login,
  aboutMe,
  modifyMe,
} from "../controllers/members.controllers.js";

const router = Router();

router.get("/", getAllMembers);
router.get("/me", authenticate, aboutMe);
router.patch("/me", authenticate, validateCreationUpdate, modifyMe);
router.post("/register", authLimiter, validateCreationUpdate, register);
router.post("/login", authLimiter, validateCreationUpdate, login);
router.get("/:id", getOneMember);

export default router;
