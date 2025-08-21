import express from 'express';
import { askAI } from '../services/llmService.js';

const router = express.Router();

router.post("/",async(req,res)=>{
    try {
        const { question } = req.body;
        const response = await askAI(question);
        res.json(response);
    } catch (err) {
        res.status(500).json({error : "Something went wrong"});
    }
});

export default router;