import { Router } from "express";
import { DriverController } from "../controllers/DriverController";
import { authenticateJWT } from "../middleware/authMiddleware";

const router = Router();
const driverController = new DriverController();

router.get("/profile", authenticateJWT, (req, res) => driverController.getProfile(req, res));
router.put("/profile", authenticateJWT, (req, res) => driverController.updateProfile(req, res));

export default router;
