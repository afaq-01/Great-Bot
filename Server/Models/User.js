import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, require: true, trim: true, maxlenght: 100 },
    password: { type: String, require: true, trim: true, unique: true, lowerCase: true, maxlenght: 200 },
    passwordHash: { type: String, required: true }

}, { timestamps: true })

export const User = mongoose.model('User', userSchema)