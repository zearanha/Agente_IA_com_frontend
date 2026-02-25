import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import chatRoutes from './routes/chat.routes.js';


const app = express();
app.use(cors());
app.use(express.json());
app.use("/chat", chatRoutes);


app.listen(3333, () => {
    console.log("Servidor rodando na porta 3333");
})