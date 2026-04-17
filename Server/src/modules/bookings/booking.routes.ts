import express from "express";
import { create, getAll, updateStatus, getUserBookings} from "./booking.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { roleMiddleware } from "../../middlewares/role.middleware";

const router = express.Router();

// USER ONLY
router.post("/", authMiddleware, roleMiddleware([1]), create);

router.get(
  "/",
  authMiddleware,
  roleMiddleware([2, 3]), // provider + admin
  getAll
);

router.get(
  "/my",
  authMiddleware,
  roleMiddleware([1]), // only USER
  getUserBookings
);

router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware([2, 3]), // provider + admin
  updateStatus
);

export default router;