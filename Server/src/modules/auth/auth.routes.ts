import express from "express";
import { login, register } from "./auth.controller";

import { authMiddleware } from "../../middlewares/auth.middleware";
import { roleMiddleware } from "../../middlewares/role.middleware";



const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, (req: any, res: any) => {
  res.json({
    message: "Protected route working",
    user: req.user,
  });
});

router.get(
  "/admin-test",
  authMiddleware,
  roleMiddleware([3]), // only ADMIN
  (req, res) => {
    res.json({ message: "Admin access granted" });
  }
);

export default router;