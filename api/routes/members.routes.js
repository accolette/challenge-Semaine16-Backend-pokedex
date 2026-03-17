import { Router } from "express";

import {
  getAllMembers,
  getOneMember,
} from "../controllers/members.controllers.js";

const router = Router();

router.get("/", getAllMembers);
router.get("/:id", getOneMember);

export default router;
