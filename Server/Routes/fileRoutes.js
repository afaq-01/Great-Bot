import express from 'express';
import {requireAuth} from '../Middleware/auth.js'
import { downloadFiles, ListFiles, deleteFile } from '../Controllers/fileController.js';

const fileRouter = express.Router();
fileRouter.use(requireAuth);

fileRouter.get('/', ListFiles);
fileRouter.get('/:id/download', downloadFiles)
fileRouter.get('/:id', deleteFiles)

export default fileRouter;

