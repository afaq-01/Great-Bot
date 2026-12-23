import jwt from 'jsonwebtoken';
import { User } from '../Models/User';

export const requireAuth = async (req, res, next) => {
    try {

        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({ error: "Authentication required" })

        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findByid(decoded.userId).select("-passwordHash").lean()

        if (!user) {
            return res.status(401).json({ error: "User not found" })


        }

        req.user = user;
        next()

    } catch (error) {

    }
}