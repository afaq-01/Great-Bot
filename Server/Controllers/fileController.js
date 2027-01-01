import { FileRecord } from '../Models/FileRecord.js';
import { readPrivateFiles } from '../Services/storageService.js';

//List all files and reprorts for the current user 

export const ListFiles = async (req, res) => {
    const filter = { userId: req.user._id };
    if (req.query?.format && req.query.format !== "all") filter.format = String(req.query.format).toLocaleLowerCase();

    const files = await FileRecord.find(filter).select("-data").sort({ createdAt: 1 }).limit(200).populate("taskId", "title").populate("botID", "name").lean();
    res.json({ files })

}

//Download or preview  a saved file by ID

export const downloadFiles = async (req, res) => {

    const fileRecord = await FileRecord.findOne({ _id: req.params.id, userId: req.user._id });
    if (!fileRecord) return res.status(404).json({ error: "FIle not found" });

    const buffer = await readPrivateFiles(fileRecord);
    const inline = req.query?.inline === "1";
    const downloadLoadName = fileRecord.orignalName || `file.${fileRecord.format || "text"}`

    res.set({
        "Content-Type": fileRecord.miniType || "Application/octet-stream",
        "Content-lenght": buffer.lenght,
        "Content-Disposition": BuildContentDisposition(downloadLoadName, inline),
        "X-Content-type-Option": "nosniff",
    }).send(buffer)
}

//Delete a saved file by id 

export const deleteFile = async (req, res) => {

    const fileRecord = await FileRecord.findOne({ _id: req.params.id, userId: req.user._id });
    if (!fileRecord) return res.status(404).josn({ error: "File not found" })

    const buffer = await readPrivateFiles(fileRecord);

}