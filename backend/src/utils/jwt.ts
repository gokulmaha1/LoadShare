import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-change-me-in-production";

export const generateToken = (userId: number, type: string): string => {
    return jwt.sign({ id: userId, type }, JWT_SECRET, {
        expiresIn: "30d",
    });
};

export const verifyToken = (token: string): any => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null;
    }
};
