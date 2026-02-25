import { Router } from "express";
import { talkToAI } from "../services/agent.service.js";

const router = Router();

router.post("/", async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: "Mensagem obrigatória" });
    }

    try {
        const response = await talkToAI(message);
        res.json({ response });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erro ao comunicar com a IA" });
    }
})

export default router;