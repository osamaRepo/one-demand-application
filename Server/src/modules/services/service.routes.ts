import express from "express";
import {
  create,
  getAll,
  update,
  remove,
} from "./service.controller";

import { authMiddleware } from "../../middlewares/auth.middleware";
import { roleMiddleware } from "../../middlewares/role.middleware";

const router = express.Router();

// ADMIN only
router.post("/", authMiddleware, roleMiddleware([3]), create);

// PUBLIC
router.get("/", getAll);

// ADMIN only
router.put("/:id", authMiddleware, roleMiddleware([3]), update);
router.delete("/:id", authMiddleware, roleMiddleware([3]), remove);

export default router;