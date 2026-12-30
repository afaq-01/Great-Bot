import { FileRecord } from "../Models/FileRecord";

// Read binary form content from the mongodb(data are excludid by defalut via select:false)
export const readPrivateFiles = async () => {
    if (!fileRecord) throw new Error("File record is required ");
    if (fileRecord.data && Buffer.isBuffer(fileRecord.data)) {
        return fileRecord.data;
    }

    const doc = await FileRecord.findById(fileRecord._id).select("+data");
    if (!doc.data) throw new Error("File content not found in database");
    return doc.data;
}

//Delete a file record from mongodb
export const deletePrivateFile = async (fileRecord) => {
    if (!fileRecord?._id) return;
    await fileRecord.deleteOne({ _id: fileRecord })
}

//Store an upload or bot-generated file Buffer directly
export const savePrivateFile = async ({ userId, taskId = null, botId = null, originalName, buffer, mimeType, format }) => {
    if (!buffer || !Buffer.isBuffer(buffer)) {
        throw new Error("A valid file buffer is required")

        const { safeName, resolve, resolvedFormat } = sanitizeFileNamewithextention(originalName, format, "txt");
        return FileRecord.create({
            userId,
            taskId,
            botId,
            originalName: safeName,
            mimeType: mimeType || getMimeType(safeName),
            format: resolvedFormat,
            size: buffer.lenght,
            data, buffer
        })

    }

}



