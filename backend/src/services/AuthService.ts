import { AppDataSource } from "../config/data-source";
import { User, UserType } from "../models/User";
import { Driver } from "../models/Driver";
import { generateOtp } from "../utils/otp";
import { generateToken } from "../utils/jwt";

export class AuthService {
    private userRepository = AppDataSource.getRepository(User);
    private driverRepository = AppDataSource.getRepository(Driver);

    async sendOtp(phone: string, type: UserType): Promise<string> {
        let user = await this.userRepository.findOne({ where: { phone, type } });

        if (!user) {
            // Create new user if they don't exist
            user = this.userRepository.create({
                phone,
                name: "New User", // Default name, can be updated later
                type,
            });
            await this.userRepository.save(user);

            // If user is a driver, create driver profile as well
            if (type === UserType.DRIVER) {
                const driver = this.driverRepository.create({
                    user_id: user.id,
                });
                await this.driverRepository.save(driver);
            }
        }

        const otp = generateOtp();
        const expiry = new Date();
        expiry.setMinutes(expiry.getMinutes() + 10); // OTP valid for 10 minutes

        user.otp = otp;
        user.otp_expiry = expiry;
        await this.userRepository.save(user);

        // TODO: In production, integrate with SMS gateway (e.g., Twilio) here.
        // For development, we'll log it to console
        console.log(`[DEV] OTP for ${phone} is ${otp}`);

        return otp; // Return it for easy testing in dev, should remove in production
    }

    async verifyOtp(phone: string, otp: string, type: UserType): Promise<{ token: string; user: User } | null> {
        const user = await this.userRepository.findOne({ where: { phone, type } });

        if (!user) {
            throw new Error("User not found");
        }

        if (user.otp !== otp) {
            throw new Error("Invalid OTP");
        }

        if (user.otp_expiry && user.otp_expiry < new Date()) {
            throw new Error("OTP Expired");
        }

        // Clear OTP after successful verification
        user.otp = undefined; // Need to be string or empty, but TypeORM will map undefined/null to DB null
        user.otp_expiry = undefined;
        await this.userRepository.save(user);

        const token = generateToken(user.id, user.type);

        return { token, user };
    }
}
