import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";
import { UserType } from "../models/User";

const authService = new AuthService();

export class AuthController {

    async sendOtp(req: Request, res: Response): Promise<void> {
        try {
            const { phone, type } = req.body;

            if (!phone || !type) {
                res.status(400).json({ success: false, message: "Phone and Type are required." });
                return;
            }

            if (!Object.values(UserType).includes(type)) {
                res.status(400).json({ success: false, message: "Invalid user type." });
                return;
            }

            const otp = await authService.sendOtp(phone, type);
            res.status(200).json({
                success: true,
                message: "OTP sent successfully",
                dev_otp: otp // REMOVE THIS IN PRODUCTION
            });
        } catch (error: any) {
            console.error("sendOtp error:", error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    async verifyOtp(req: Request, res: Response): Promise<void> {
        try {
            const { phone, otp, type } = req.body;

            if (!phone || !otp || !type) {
                res.status(400).json({ success: false, message: "Phone, OTP and Type are required." });
                return;
            }

            const result = await authService.verifyOtp(phone, otp, type);

            if (!result) {
                res.status(400).json({ success: false, message: "Verification failed." });
                return;
            }

            res.status(200).json({
                success: true,
                message: "OTP verified successfully",
                data: result
            });

        } catch (error: any) {
            console.error("verifyOtp error:", error);
            res.status(400).json({ success: false, message: error.message || "Invalid OTP" });
        }
    }
}
