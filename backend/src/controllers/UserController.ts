import { Response } from "express";
import { AppDataSource } from "../config/data-source";
import { User } from "../models/User";
import { AuthRequest } from "../middleware/authMiddleware";

export class UserController {
    private userRepository = AppDataSource.getRepository(User);

    async getProfile(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user.id;
            const user = await this.userRepository.findOne({ where: { id: userId } });

            if (!user) {
                res.status(404).json({ success: false, message: "User not found" });
                return;
            }

            // Exclude sensitive fields before sending
            const { otp, otp_expiry, ...safeUser } = user;

            res.status(200).json({ success: true, data: safeUser });
        } catch (error) {
            console.error("getProfile error:", error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    async updateProfile(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user.id;
            const { name } = req.body;

            const user = await this.userRepository.findOne({ where: { id: userId } });

            if (!user) {
                res.status(404).json({ success: false, message: "User not found" });
                return;
            }

            if (name !== undefined) user.name = name;

            await this.userRepository.save(user);

            const { otp, otp_expiry, ...safeUser } = user;
            res.status(200).json({ success: true, message: "Profile updated", data: safeUser });
        } catch (error) {
            console.error("updateProfile error:", error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }
}
