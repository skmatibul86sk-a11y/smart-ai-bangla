import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "30kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const { message, language = "বাংলা", tool = "chat" } = req.body || {};
    if (typeof message !== "string" || !message.trim() || message.length > 5000) {
      return res.status(400).json({ error: "১–৫০০০ অক্ষরের মধ্যে একটি বার্তা লিখুন।" });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: "AI সংযোগ এখনো চালু হয়নি। সার্ভারে GEMINI_API_KEY সেট করুন।"
      });
    }
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = `You are SMART AI BANGLA, a helpful assistant. Reply in ${language}.
The user's selected tool is: ${tool}. Be clear, practical and safe.
If asked for a YouTube script, format it as scenes. If asked for business help,
give realistic small-business advice. User message: ${message}`;
    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });
    res.json({ answer: result.text || "দুঃখিত, উত্তর তৈরি করা যায়নি।" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "এই মুহূর্তে উত্তর তৈরি করা যাচ্ছে না। পরে আবার চেষ্টা করুন।" });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "SMART AI BANGLA" }));
app.listen(port, () => console.log(`SMART AI BANGLA running at http://localhost:${port}`));