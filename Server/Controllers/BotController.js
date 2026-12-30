import { Bot } from "../Models/Bot.js"

//List all bots belonging to the current user
export const listBots = async (req, res) => {
    res.json({ bots: await Bot.find({ userId: req.user._id }).sort({ createdAt: -1 }).lean() })

}

//Get a single bot by id for the current user 
export const getBot = async (req, res) => {
    const bot = await Bot.findOne({ _id: req.params.id, userId: req.user._id }).lean();
    if (!bot) {
        return res.statu(404).josn({ error: "Bot not found" })
    }
    res.json({ bot })
}

//Create a new bot with given sitting
export const createBot = async (req, res) => {
    const { userId, ...body } = req.body;
    const bot = await Bot.create({ userId: req.user._id, body })
    res.json({ bot })

}

//Delete a bot and its chathistory
export const deleteBot = async (req, res) => {
    await ChatSession.deleteMany({ botId: req.params.id, userId: req.user._id })
    const deleted = await Bot.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!deleted) return res.status(404.).json({ error: "Bot not found" });

    res.json({ ok: true })

}