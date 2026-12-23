import mongoose from "mongoose";

const fileRecordSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", require: true, index: true },
    taskId: { type: mongoose.Schema.Types.ObjectId, ref: "Task", require: true, index: true, default: null },
    botId: { type: mongoose.Schema.Types.ObjectId, ref: "bot", default: null },
    orignalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    format: { type: String, required: true },
    size: { type: String, required: true },
    data: { type: String, required: true, select: false },

}, { timestamps: true })

fileRecordSchema.index({ userId: 1, createdAt: -1 });

export const FileRecord = mongoose.model('FileRecord', fileRecordSchema);
