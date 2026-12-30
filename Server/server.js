import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import "dotenv/config";
import {errorHandler} from './Data/assets.js'
import { ConnectDB } from './Config/db.js';
import authRouter from './Routes/authRoutes.js';
import botRouter from './Routes/botRoutes.js';
import fileRouter from './Routes/fileRoutes.js';

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use(errorHandler);

ConnectDB()


app.get('/', (req, res) => {
    res.send("server is live ")
})

app.use("/api/auht",authRouter);
app.use("/api/bots",botRouter);
app.use("/api/files",fileRouter);



const port = process.env.PORT || 3000
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})