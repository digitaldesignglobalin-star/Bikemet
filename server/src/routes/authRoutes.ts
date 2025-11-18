import { Router } from "express";
import {
  registerController,
  loginController,
} from "../controllers/authController";
import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

router.post("/register/:role", registerController);
router.post("/login/:role", loginController);

router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "This is a protected profile route.",
    user: (req as any).user,
  });
});

export default router;
