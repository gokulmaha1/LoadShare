import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { authenticateJWT } from "../middleware/authMiddleware";

const router = Router();
const userController = new UserController();

router.get("/profile", authenticateJWT, (req, res) => userController.getProfile(req, res));
router.put("/profile", authenticateJWT, (req, res) => userController.updateProfile(req, res));

export default router;
