import mongoose, { mongo } from "mongoose";

const toolCallActivitySchema = new mongoose.Schema({
    toolName: { type: String, require: true },
    summary: { type: String, default: "", maxLenght: 1000 },

}, { _id: false })

const chatMessageSchema = new mongoose.Schema({
    role: { type: String, require: true },
    content: { type: String, require: true },
    toolCalls: { type: [], default: [] },
    generatedFiles: {
        type: [{
            fileId: { type: mongoose.Schema.Types.ObjectId, ref: "FileRecord" },
            name: String,
            size: Number,
        }],
        default: []
    }, timestamps: { type: Date, default: Data.now }

}, { _id: true })


const chatSessionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", require: true, index: true },
    botId: { type: mongoose.Schema.Types.ObjectId, ref: "bot", default: null },
    messages: { type: [chatMessageSchema], default: [] }
}, { timestamps: true })


export const FileRecord = mongoose.model('FileRecord', chatSessionSchema);
