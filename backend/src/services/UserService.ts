import { AppDataSource } from "../config/data-source";
import { User, UserType } from "../models/User";

export class UserService {
    private userRepository = AppDataSource.getRepository(User);

    async createUser(name: string, phone: string, type: UserType = UserType.CUSTOMER) {
        const existingUser = await this.userRepository.findOneBy({ phone });
        if (existingUser) {
            return existingUser;
        }

        const user = this.userRepository.create({ name, phone, type });
        return this.userRepository.save(user);
    }

    async findUserByPhone(phone: string) {
        return this.userRepository.findOneBy({ phone });
    }

    async generateOTP(phone: string) {
        // In production, integrate with SMS gateway (Twilio/Kaleyra)
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        const user = await this.findUserByPhone(phone);

        if (user) {
            user.otp = otp;
            user.otp_expiry = new Date(Date.now() + 5 * 60 * 1000); // 5 mins
            await this.userRepository.save(user);
        }

        return otp;
    }

    async verifyOTP(phone: string, otp: string) {
        const user = await this.findUserByPhone(phone);
        if (!user || user.otp !== otp) {
            return false;
        }

        if (user.otp_expiry && user.otp_expiry < new Date()) {
            return false;
        }

        // Clear OTP after successful verification
        user.otp = undefined;
        user.otp_expiry = undefined;
        await this.userRepository.save(user);

        return user;
    }
}
