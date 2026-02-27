import { Router } from "express";
import { AuthController } from "../controllers/AuthController";

const router = Router();
const authController = new AuthController();

// We have to bind `authController` context inside the router 
router.post("/send-otp", (req, res) => authController.sendOtp(req, res));
router.post("/verify-otp", (req, res) => authController.verifyOtp(req, res));

export default router;
