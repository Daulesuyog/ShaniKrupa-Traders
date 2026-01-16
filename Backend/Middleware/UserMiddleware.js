import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const userMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization; // ✅ FIX

        if (!authHeader) {
            return res.status(401).json({
                message: "Please provide a token to access this resource"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.SHANEKRUPA_SECRET);

        req.user = decoded;   // ✅ NOW AVAILABLE EVERYWHERE

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token",
            error: error.message
        });
    }
};
