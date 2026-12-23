import mongoose from "mongoose";

const botschema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", require: true, index: true },
    name: { type: String, required: true, trim: true, maxlenght: 100 },
    description: { type: String, default: "", trim: true, maxlenght: 100 },
    avatar: { type: String, defaut: "/character_1.png" },
    instruction: { type: String, default: "", maxlenght: 6000 },
    enabledtools: {
        webSearch: { type: Boolean, default: true },
        browserAutomation: { type: Boolean, default: true },
        Apirequests: { type: Boolean, default: true },
        reportGeneration: { type: Boolean, default: true },
        imageGeneration: { type: Boolean, default: true },

    }
}, { timestamps: true })

botschema.index({ userId: 1, createdAt: -1 });

export const Bot=mongoose.model('Bot',botschema); 