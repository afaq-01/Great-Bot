//Register new user and return token

import { User } from "../Models/User";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

export const signUP = async (req, res) => {
    const { name, email, password } = req.body;
    if (await User.exists({ email })) {
        return res.status(409).json({ error: "An account with this email already exists" })

    }

    if (!password) {
        return res.status(401).json({error:"Password is required"})
        
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });

    const token = jwt.sign({ userId: user._id }, process.env.JWTSECRET, { expiresIn: "7d" })

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'Production',
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.json({
        user: { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt },
        token
    })

}

//Verify the credentials and return the auth token

export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ error: "Invalid email or password" })

    }

    const token = jwt.sign({ userId: user._id }, process.env.JWTSECRET, { expiresIn: "7d" })

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'Production',
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.json({
        user: { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt },
        token
    })

}

//Clear the cookie and log the user out 
export const loginOut = async (req, re) => {

    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'Production',
        sameSite: "lax",
        path: '/'
    })

    res.json({ ok: true })
}

//Return the currently login user profile 
export const me = async (req, res) => {
    const { _id: id, name, email, createdAt } = req.user;
    res.json({ user: { id, name, email, createdAt } })


}