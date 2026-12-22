//Register new user and return token

import { User } from "../Models/User";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

export const signUP = async (req, res) => {
    const { name, email, password } = req.body;
    if (await User.exists({ email })) {
        return res.status(409).json({ error: "An account with this email already exists" })

    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });

    const token= jwt.sign({userId:user._id},process.env.JWTSECRET,{expiresIn:"7d"})

}

//Verify the credentials and return the auth token

export const login = async (req, re) => {

}

//Clear the cookie and log the user out 
export const loginOut = async (req, re) => {

}

//Return the currently login user profile 
export const me = async (req, res) => {

}