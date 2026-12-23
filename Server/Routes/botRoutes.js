import { Router } from "express";
import { requireAuth } from "../Middleware/auth.js"
import { createBot, deleteBot, getBot, listBots } from "../Controllers/BotController";

const botRouter = Router();

botRouter.use(requireAuth)

botRouter.get('/', listBots);
botRouter.post('/', createBot);
botRouter.get('/:id', getBot);
botRouter.delete('/:id', deleteBot);

export dafault botRouter;
