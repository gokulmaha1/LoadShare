import { Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Driver } from "../models/Driver";
import { UserType } from "../models/User";
import { AuthRequest } from "../middleware/authMiddleware";

export class DriverController {
    private driverRepository = AppDataSource.getRepository(Driver);

    async getProfile(req: AuthRequest, res: Response): Promise<void> {
        try {
            const user = req.user;

            if (user.type !== UserType.DRIVER) {
                res.status(403).json({ success: false, message: "Forbidden" });
                return;
            }

            const driver = await this.driverRepository.findOne({
                where: { user_id: user.id },
                relations: ["user"]
            });

            if (!driver) {
                res.status(404).json({ success: false, message: "Driver profile not found" });
                return;
            }

            const { otp, otp_expiry, ...safeUser } = driver.user;
            const safeDriver = { ...driver, user: safeUser };

            res.status(200).json({ success: true, data: safeDriver });
        } catch (error) {
            console.error("getProfile error:", error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }

    async updateProfile(req: AuthRequest, res: Response): Promise<void> {
        try {
            const user = req.user;

            if (user.type !== UserType.DRIVER) {
                res.status(403).json({ success: false, message: "Forbidden" });
                return;
            }

            const { is_online, current_lat, current_lng, vehicle_type, vehicle_number } = req.body;

            const driver = await this.driverRepository.findOne({ where: { user_id: user.id } });

            if (!driver) {
                res.status(404).json({ success: false, message: "Driver profile not found" });
                return;
            }

            if (is_online !== undefined) driver.is_online = is_online;
            if (current_lat !== undefined) driver.current_lat = current_lat;
            if (current_lng !== undefined) driver.current_lng = current_lng;
            if (vehicle_type !== undefined) driver.vehicle_type = vehicle_type;
            if (vehicle_number !== undefined) driver.vehicle_number = vehicle_number;

            await this.driverRepository.save(driver);

            res.status(200).json({ success: true, message: "Driver profile updated", data: driver });
        } catch (error) {
            console.error("updateProfile error:", error);
            res.status(500).json({ success: false, message: "Internal server error" });
        }
    }
}
