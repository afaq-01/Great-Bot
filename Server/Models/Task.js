import mongoose from "mongoose";

const executionLogSchema = new mongoose.Schema({
    timestamps: { type: Date, default: Date.now },
    types: { type: String, required: true },
    toolName: { type: String, default: "" },
    message: { type: String, required: true, maxlenght: 1000 },
    details: { type: String, default: "", maxlenght: 4000 }
}, { _id: false })

const browserActivitySchema = new mongoose.Schema({
    timestamps: { type: Date, default: Date.now },
}, { _id: false })

const fileRefSchema = new mongoose.Schema({
    fileId: { type: mongoose.Schema.Types.ObjectId, ref: "FileRecord", required: true },
    name: { type: String, required: true },
    format: { type: String, default: "" },
    size: { type: String, default: 0 },

}, { _id: false })


const taskSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", require: true, index: true },
    botId: { type: mongoose.Schema.Types.ObjectId, ref: "bot", default: null },
    title: { type: String, required: true, maxlenght: 200, trim: true },
    description: { type: String, required: true, maxlenght: 8000 },
    status: { type: String, default: "pending" },
    executionLogs: { type: [executionLogSchema], default: [] },
    browserActivity: { type: [browserActivitySchema], default: [] },
    finalResult: { type: String, default: "" },
    generatedFile: { type: [fileRefSchema], default: [] },
    error: { type: String, default: "" },
    startedAt: { type: String, default: null },
    completedAt: { type: Data, default: null },
    durationdAt: { type: Data, default: null },


}, { timestamps: true })

taskSchema.index({ userId: 1, createdAt: -1 })
taskSchema.index({ userId: 1, status: 1, createdAt: -1 })
taskSchema.index({ userId: 1, createdAt: -1 })
taskSchema.index({ userId: 1, createdAt: -1 })


export const Task = mongoose.model('Task', taskSchema);